from ecom import db, login_manager
from datetime import datetime
from flask_login import UserMixin


@login_manager.user_loader
def load_user(user_id):
    return User.query.get(int(user_id))

# NGười dùng hệ thống:Nhân viên, quản lý, admin 
class User(db.Model,UserMixin):
    # Thông tin cơ bản
    id = db.Column(db.Integer, autoincrement=True, primary_key=True, unique=True)
    full_name = db.Column(db.String(30), nullable=False)
    user_name = db.Column(db.String(30), nullable=False)
    email = db.Column(db.String(100), nullable=False, unique=True)
    password=db.Column(db.String(25), nullable=False)
    birth_date = db.Column(db.Date)
    gender = db.Column(db.String(10))
    address = db.Column(db.String(255))
    avatar = db.Column(db.String(255))

    # Thông tin bổ sung
    role = db.Column(db.String(20), nullable=False, default="User")
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    last_login = db.Column(db.DateTime)

    def to_json(self):
        # """Chuyển đổi object thành JSON"""
        return {
            "id": self.id,
            "full_name": self.full_name,
            "user_name": self.user_name,
            "email": self.email,
            "password":self.password,
            "birth_date": self.birth_date.strftime("%Y-%m-%d") if self.birth_date else None,
            "gender": self.gender,
            "address": self.address,
            "avatar": self.avatar,
            "role": self.role,
            "created_at": self.created_at.strftime("%Y-%m-%d %H:%M:%S") if self.created_at else None,
            "updated_at": self.updated_at.strftime("%Y-%m-%d %H:%M:%S") if self.updated_at else None,
            "last_login": self.last_login.strftime("%Y-%m-%d %H:%M:%S") if self.last_login else None
        }

    def __repr__(self):
        return f"<User {self.user_name}>"
    

# Bảng chứa thông tin khách hàng:Customer
class Customer(db.Model):
    __tablename__ = "customer"

    # Thông tin cá nhân
    id_number = db.Column(db.Integer, primary_key=True, unique=True, nullable=False)  
    full_name = db.Column(db.String(30), nullable=True)
    birth_date = db.Column(db.Date, nullable=True)
    gender = db.Column(db.String(10), nullable=True)

    # Thông tin liên hệ
    phone = db.Column(db.String(15), nullable=True, unique=True)
    email = db.Column(db.String(100), nullable=True, unique=True)

    # Địa chỉ cá nhân
    address = db.Column(db.String(255), nullable=True)
    city = db.Column(db.String(50), nullable=True)
    district = db.Column(db.String(50), nullable=True)
    ward = db.Column(db.String(50), nullable=True)
    address_detail = db.Column(db.String(255), nullable=True)

    # Thông tin doanh nghiệp
    business_name = db.Column(db.String(100), nullable=False)
    business_type = db.Column(db.String(100), nullable=False)
    business_code = db.Column(db.String(30), nullable=False, unique=True)
    license_date = db.Column(db.Date, nullable=True)
    gacp_certified = db.Column(db.Boolean, default=False)

    # Người đại diện
    representative_name = db.Column(db.String(50), nullable=False)
    representative_phone = db.Column(db.String(15), nullable=True)

    # Thông tin bổ sung
    introduction = db.Column(db.Text, nullable=True)
    website = db.Column(db.String(255), nullable=True)

    def __repr__(self):
        return f"<Customer {self.id_number} - {self.full_name}>"

    def __str__(self):
        return self.full_name
    def to_json(self):
        # """Chuyển đổi object thành JSON"""
        return {
            'id_number': self.id_number,
            'full_name': self.full_name,
            'birth_date': self.birth_date.isoformat() if self.birth_date else None,
            'gender': self.gender,
            'phone': self.phone,
            'email': self.email,
            'address': self.address,
            'city': self.city,
            'district': self.district,
            'ward': self.ward,
            'address_detail': self.address_detail,
            'business_name': self.business_name,
            'business_type': self.business_type,
            'business_code': self.business_code,
            'license_date': self.license_date.isoformat() if self.license_date else None,
            'gacp_certified': self.gacp_certified,
            'representative_name': self.representative_name,
            'representative_phone': self.representative_phone,
            'introduction': self.introduction,
            'website': self.website
        }