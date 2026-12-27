import os,time
import bcrypt,jwt
from bson import ObjectId
from fastapi import FastAPI,Depends,HTTPException
from fastapi.responses import JSONResponse
from fastapi.security import HTTPBearer
from pymongo.errors import DuplicateKeyError
from database import get_db
import models

app = FastAPI()
SECRET=os.environ["JWT_SECRET"]+":junior"   # separate from Class 10 and admin tokens
ADMIN_SECRET=os.environ["JWT_SECRET"]+":panel"   # same secret admin.js signs with
bearer=HTTPBearer()

@app.exception_handler(DuplicateKeyError)
def duplicate(request,error):
   return JSONResponse({"detail":"That id or username already exists."},409)

def admin_only(cred=Depends(bearer)):
   try:
      role=jwt.decode(cred.credentials,ADMIN_SECRET,algorithms=["HS256"]).get("role")
   except jwt.PyJWTError:
      role=None
   if role!="panel":
      raise HTTPException(403,"Admin only")

def current_student(cred=Depends(bearer),db=Depends(get_db)):
   try:
      id=ObjectId(jwt.decode(cred.credentials,SECRET,algorithms=["HS256"])["sub"])
   except Exception:
      raise HTTPException(401,"Please log in again.")
   Student=db.junior_students.find_one({"_id":id})
   if Student:
      return Student
   raise HTTPException(401,"Please log in again.")

# the id you type becomes MongoDB's _id, so it can't repeat
def to_doc(model):
   data=model.model_dump()
   data["_id"]=data.pop("id")
   return data

# ---------- admin: you add students, tests and questions ----------
@app.post("/api/junior/students",dependencies=[Depends(admin_only)])
def add_student(stu:models.student,db=Depends(get_db)):
   data=stu.model_dump()
   data["password_hash"]=bcrypt.hashpw(data.pop("password").encode(),bcrypt.gensalt()).decode()
   db.junior_students.insert_one(data)
   return "student added successfully"

@app.post("/api/junior/tests",dependencies=[Depends(admin_only)])
def add_test(t:models.test,db=Depends(get_db)):
   db.junior_tests.insert_one(to_doc(t))
   return t

@app.post("/api/junior/questions",dependencies=[Depends(admin_only)])
def add_question(q:models.question,db=Depends(get_db)):
   db.junior_questions.insert_one(to_doc(q))
   return q

@app.put("/api/junior/questions/{id}",dependencies=[Depends(admin_only)])
def update_question(id:int,q:models.question,db=Depends(get_db)):
   data=q.model_dump()
   data.pop("id")
   result=db.junior_questions.update_one({"_id":id},{"$set":data})
   if result.matched_count:
      return "question updated successfully"
   raise HTTPException(404,"question not found")

# ---------- students ----------
@app.post("/api/junior/login")
def log_in(body:models.login,db=Depends(get_db)):
   s=db.junior_students.find_one({"username":body.username})
   if not s or not bcrypt.checkpw(body.password.encode(),s["password_hash"].encode()):
      raise HTTPException(401,"Wrong username or password.")
   token=jwt.encode({"sub":str(s["_id"]),"exp":int(time.time())+8*3600},SECRET,algorithm="HS256")
   return {"token":token,"name":s["name"],"class_level":s["class_level"]}

def get_questions(test_id,db):
   return list(db.junior_questions.find({"test_id":test_id}).sort("_id",1))

def get_attempt(student_id,test_id,db):
   return db.junior_attempts.find_one({"_id":f"{student_id}:{test_id}"})

def open_test(test_id,s,db):
   t=db.junior_tests.find_one({"_id":test_id,"class_level":s["class_level"]})
   if not t:
      raise HTTPException(404,"Test not found.")
   # creates the attempt only the first time, so the timer never restarts
   db.junior_attempts.update_one({"_id":f"{s['_id']}:{test_id}"},
      {"$setOnInsert":{"student_id":s["_id"],"test_id":test_id,"started_at":time.time(),"score":None}},upsert=True)
   a=get_attempt(s["_id"],test_id,db)
   if a["score"] is not None:
      raise HTTPException(409,"You already submitted this test.")
   return t,a,int(t["minutes"]*60-(time.time()-a["started_at"]))

@app.get("/api/junior/tests")
def get_tests(s=Depends(current_student),db=Depends(get_db)):
   result=[]
   for t in db.junior_tests.find({"class_level":s["class_level"]}).sort("_id",1):
      a=get_attempt(s["_id"],t["_id"],db)
      score=a["score"] if a else None
      result.append({"id":t["_id"],"title":t["title"],"subject":t["subject"],"minutes":t["minutes"],
         "question_count":len(get_questions(t["_id"],db)),"submitted":score is not None,"score":score})
   return result

@app.get("/api/junior/tests/{id}")
def get_test(id:int,s=Depends(current_student),db=Depends(get_db)):
   t,a,left=open_test(id,s,db)
   return {"title":t["title"],"seconds_left":max(0,left),
      "questions":[{"id":q["_id"],"question":q["question"],"options":q["options"]} for q in get_questions(id,db)]}

@app.post("/api/junior/tests/{id}/submit")
def submit_test(id:int,body:models.submission,s=Depends(current_student),db=Depends(get_db)):
   t,a,left=open_test(id,s,db)
   answers=body.answers if left>-60 else {}   # 1 minute grace
   qs=get_questions(id,db)
   score=sum(answers.get(str(q["_id"]))==q["correct"] for q in qs)
   # score:None in the filter stops a second submission overwriting the first
   result=db.junior_attempts.update_one({"_id":a["_id"],"score":None},{"$set":{"answers":answers,"score":score}})
   if not result.modified_count:
      raise HTTPException(409,"You already submitted this test.")
   return {"score":score,"total":len(qs)}

@app.get("/api/junior/questions")
def review(s=Depends(current_student),db=Depends(get_db)):
   done=db.junior_attempts.find({"student_id":s["_id"],"score":{"$ne":None}})
   return [{"id":q["_id"],"question":q["question"],"options":q["options"],"correct":q["correct"],
      "explanation":q["explanation"],"chosen":a["answers"].get(str(q["_id"]))}
      for a in done for q in get_questions(a["test_id"],db)]
