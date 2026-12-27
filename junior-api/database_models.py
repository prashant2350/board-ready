from sqlalchemy import Column,Integer,String,Float,JSON,ForeignKey
from sqlalchemy.ext.declarative import declarative_base

Base=declarative_base()

class student(Base):
  __tablename__="students"
  id=Column(Integer,primary_key=True,index=True)
  username=Column(String,unique=True)
  password_hash=Column(String)
  name=Column(String)
  class_level=Column(Integer)

class test(Base):
  __tablename__="tests"
  id=Column(Integer,primary_key=True,index=True)
  class_level=Column(Integer)
  subject=Column(String)
  title=Column(String)
  minutes=Column(Integer)

class question(Base):
  __tablename__="questions"
  id=Column(Integer,primary_key=True,index=True)
  test_id=Column(Integer,ForeignKey("tests.id"))
  question=Column(String)
  options=Column(JSON)
  correct=Column(Integer)
  explanation=Column(String)

class attempt(Base):
  __tablename__="attempts"
  student_id=Column(Integer,ForeignKey("students.id"),primary_key=True)
  test_id=Column(Integer,ForeignKey("tests.id"),primary_key=True)
  started_at=Column(Float)
  answers=Column(JSON)
  score=Column(Integer)
