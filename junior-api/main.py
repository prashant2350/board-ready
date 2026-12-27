import os,time
import bcrypt,jwt
from fastapi import FastAPI,Depends,HTTPException
from fastapi.security import HTTPBearer
from sqlalchemy.orm import Session
from database import session,engine
import database_models,models

app = FastAPI()
database_models.Base.metadata.create_all(bind=engine)
SECRET=os.environ["JUNIOR_JWT_SECRET"]
ADMIN_KEY=os.environ["JUNIOR_ADMIN_KEY"]
bearer=HTTPBearer()

def get_db():
   db=session()
   try:
      yield db
   finally:
      db.close()

def admin_only(cred=Depends(bearer)):
   if cred.credentials!=ADMIN_KEY:
      raise HTTPException(403,"Admin only")

def current_student(cred=Depends(bearer),db:Session=Depends(get_db)):
   try:
      id=int(jwt.decode(cred.credentials,SECRET,algorithms=["HS256"])["sub"])
   except jwt.PyJWTError:
      raise HTTPException(401,"Please log in again.")
   Student=db.query(database_models.student).filter(database_models.student.id==id).first()
   if Student:
      return Student
   raise HTTPException(401,"Please log in again.")

# ---------- admin: you add students, tests and questions ----------
@app.post("/api/junior/students",dependencies=[Depends(admin_only)])
def add_student(stu:models.student,db:Session=Depends(get_db)):
   data=stu.model_dump()
   data["password_hash"]=bcrypt.hashpw(data.pop("password").encode(),bcrypt.gensalt()).decode()
   db.add(database_models.student(**data))
   db.commit()
   return "student added successfully"

@app.post("/api/junior/tests",dependencies=[Depends(admin_only)])
def add_test(t:models.test,db:Session=Depends(get_db)):
   db.add(database_models.test(**t.model_dump()))
   db.commit()
   return t

@app.post("/api/junior/questions",dependencies=[Depends(admin_only)])
def add_question(q:models.question,db:Session=Depends(get_db)):
   db.add(database_models.question(**q.model_dump()))
   db.commit()
   return q

@app.put("/api/junior/questions/{id}",dependencies=[Depends(admin_only)])
def update_question(id:int,q:models.question,db:Session=Depends(get_db)):
   db_q=db.query(database_models.question).filter(database_models.question.id==id).first()
   if db_q:
      db_q.test_id=q.test_id
      db_q.question=q.question
      db_q.options=q.options
      db_q.correct=q.correct
      db_q.explanation=q.explanation
      db.commit()
      return "question updated successfully"
   raise HTTPException(404,"question not found")

# ---------- students ----------
@app.post("/api/junior/login")
def log_in(body:models.login,db:Session=Depends(get_db)):
   s=db.query(database_models.student).filter(database_models.student.username==body.username).first()
   if not s or not bcrypt.checkpw(body.password.encode(),s.password_hash.encode()):
      raise HTTPException(401,"Wrong username or password.")
   token=jwt.encode({"sub":str(s.id),"exp":int(time.time())+8*3600},SECRET,algorithm="HS256")
   return {"token":token,"name":s.name,"class_level":s.class_level}

def get_questions(test_id,db):
   return db.query(database_models.question).filter(database_models.question.test_id==test_id).order_by(database_models.question.id).all()

def get_attempt(student_id,test_id,db):
   return db.query(database_models.attempt).filter(database_models.attempt.student_id==student_id,database_models.attempt.test_id==test_id).with_for_update().first()

def open_test(test_id,s,db):
   t=db.query(database_models.test).filter(database_models.test.id==test_id,database_models.test.class_level==s.class_level).first()
   if not t:
      raise HTTPException(404,"Test not found.")
   a=get_attempt(s.id,test_id,db)
   if not a:
      a=database_models.attempt(student_id=s.id,test_id=test_id,started_at=time.time())
      db.add(a)
   if a.score is not None:
      raise HTTPException(409,"You already submitted this test.")
   return t,a,int(t.minutes*60-(time.time()-a.started_at))

@app.get("/api/junior/tests")
def get_tests(s=Depends(current_student),db:Session=Depends(get_db)):
   result=[]
   for t in db.query(database_models.test).filter(database_models.test.class_level==s.class_level).all():
      a=get_attempt(s.id,t.id,db)
      score=a.score if a else None
      result.append({"id":t.id,"title":t.title,"subject":t.subject,"minutes":t.minutes,
         "question_count":len(get_questions(t.id,db)),"submitted":score is not None,"score":score})
   return result

@app.get("/api/junior/tests/{id}")
def get_test(id:int,s=Depends(current_student),db:Session=Depends(get_db)):
   t,a,left=open_test(id,s,db)
   data={"title":t.title,"seconds_left":max(0,left),
      "questions":[{"id":q.id,"question":q.question,"options":q.options} for q in get_questions(id,db)]}
   db.commit()
   return data

@app.post("/api/junior/tests/{id}/submit")
def submit_test(id:int,body:models.submission,s=Depends(current_student),db:Session=Depends(get_db)):
   t,a,left=open_test(id,s,db)
   answers=body.answers if left>-60 else {}   # 1 minute grace
   qs=get_questions(id,db)
   score=sum(answers.get(str(q.id))==q.correct for q in qs)
   a.answers=answers
   a.score=score
   db.commit()
   return {"score":score,"total":len(qs)}

@app.get("/api/junior/questions")
def review(s=Depends(current_student),db:Session=Depends(get_db)):
   done=db.query(database_models.attempt).filter(database_models.attempt.student_id==s.id,database_models.attempt.score.isnot(None)).all()
   return [{"id":q.id,"question":q.question,"options":q.options,"correct":q.correct,
      "explanation":q.explanation,"chosen":a.answers.get(str(q.id))}
      for a in done for q in get_questions(a.test_id,db)]
