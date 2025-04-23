from flask import Flask
from flask_sqlalchemy import SQLAlchemy
from flask_cors import CORS
from flask_migrate import Migrate
from flask_login import LoginManager



app=Flask(__name__)
db=SQLAlchemy()
login_manager = LoginManager()

CORS(app,supports_credentials=True) # Chấp nhận tất cả các nguồn lấy API
# supports_credentials=True : Phải có để client gửi được cookie

app.config["SQLALCHEMY_DATABASE_URI"] = "mysql+pymysql://root:123456@localhost/ecom"
app.config['SECRET_KEY']="chibi"

db.init_app(app)
login_manager.init_app(app)

migrate=Migrate(app,db)

from ecom import routes
