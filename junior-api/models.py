from pydantic import BaseModel

class login(BaseModel):
  username:str
  password:str

class student(BaseModel):
  username:str
  password:str
  name:str
  class_level:int

class test(BaseModel):
  id:int
  class_level:int
  subject:str
  title:str
  minutes:int=30

class question(BaseModel):
  id:int
  test_id:int
  question:str
  options:list[str]
  correct:int          # counts from 0
  explanation:str=""

class submission(BaseModel):
  answers:dict[str,int]
