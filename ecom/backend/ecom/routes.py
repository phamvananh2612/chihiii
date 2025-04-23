from ecom import app, db
from ecom.models import User, Customer
from flask import request, jsonify
from datetime import datetime
from sqlalchemy import or_
from flask_login import current_user, login_required, login_user, logout_user

# lấy tất cả người dùng
@app.route("/api/users", methods=["GET"])
def get_all_user():
    list_user=User.query.all()
    result=[user.to_json() for user in list_user]
    return jsonify(result), 200


# tạo  người dùng mới: form đăng kí
@app.route("/api/users",methods=['POST'])
def create_new_user():
    try:
        data = request.json
        required_field=["full_name","user_name","email","password"]
        for field in required_field:
            if field not in data:
                return jsonify({"error":f'Thiếu trường {field}'}), 400
        new_user = User(
            full_name=data.get("full_name"),
            user_name=data.get("user_name"),
            email=data.get("email"),
            password=data.get("password"),
            birth_date=data.get("birth_date"),  # Ngày sinh có thể cần chuyển đổi định dạng nếu cần
            gender=data.get("gender"),
            address=data.get("address"),
            avatar=data.get("avatar"),
            role=data.get("role", "User"),  # Mặc định là "User" nếu không có giá trị
            created_at=datetime.utcnow(),  # Ngày tạo mặc định
            updated_at=datetime.utcnow()  # Ngày cập nhật mặc định
        )
        check_mail=User.query.filter_by(email=data.get("email")).first()
        if check_mail:
            return ({"message":"Email này đã tồn tại! Vui lòng chọn email khác"}), 400
        
        check_username=User.query.filter_by(user_name=data.get("user_name")).first()
        if check_username:
            return ({"message":"Tên người dùng này đã tồn tại! Vui lòng chọn tên khác"}), 400
        
        check_password=data.get("confirm_password")
        password=data.get("password")
        if check_password!=password:
            return jsonify({"message":"Mật khẩu xác nhận không khớp"}), 400

        
        db.session.add(new_user)
        db.session.commit()
        return jsonify({"message":"Thêm mới thành công người dùng"}),500
    except Exception as e:
        db.session.rollback()
        return jsonify({"message":str(e)})
    


# check email hoặc user name :form Đăng nhập
@app.route("/api/users/login", methods=["POST"])
def check_login():
    try:
        data=request.json
        print(data)
        username_or_email=data.get("username_or_email")
        password=data.get("password")

        if not username_or_email or not password:
            return jsonify({"message":"Vui lòng nhập đầy đủ thông tin đăng nhập"}), 400
        
        user=User.query.filter(or_(
            User.user_name==username_or_email,User.email==username_or_email
        )).first()
        if (user and user.password == password):
            login_user(user)
            return jsonify({"message":"Đăng nhập thành công","user":user.to_json(), "is_authenticated": True}), 200
        else:
            return jsonify({"message":"Đăng nhập không thành công", "is_authenticated": False}), 400
    
    except Exception as e:
        return jsonify({"message":str(e)}), 400



# # lấy thông tin khi người dùng đăng nhập thành công
# @app.route("/api/users/me", methods=["GET"])
# def get_current_user():
#     if current_user.is_authenticated:
#         return jsonify({"user":current_user.to_json(),"is_authenticated":True}), 200
#     else:  return jsonify({"user":None,"is_authenticated":False}),200
# không cần nữa vì biến is_authenticated được lưu trong store trong Redux của fe

# người dùng Đăng xuất
@app.route("/api/users/logout", methods=["POST"])
@login_required
def logout():
    logout_user()
    return jsonify({"message":"Đăng xuất thành công", "is_authenticated":"False"}), 200


# xóa 1 người dùng
@app.route("/api/users/<int:id>", methods=["DELETE"])
def delete_user(id):
    user=User.query.filter_by(id=id).first()
    if user is None:
        return jsonify({"error":"Người dùng này không tổn tại"}), 404
    db.session.delete(user)
    db.session.commit()

    return jsonify({"message":"Xóa người dùng thành công"}), 500


# cập nhật người dùng
@app.route("/api/users/<int:id>", methods=["PATCH"])
def update_user(id):
    user=User.query.filter_by(id=id).first()
    if user is None:
        return jsonify({"error":"Người dùng này không tổn tại"}), 404
    
    data = request.json 
    user.full_name = data.get("full_name", user.full_name)
    user.user_name = data.get("user_name", user.user_name)
    user.email = data.get("email", user.email)
    user.birth_date = data.get("birth_date", user.birth_date)  # Có thể cần chuyển đổi kiểu
    user.gender = data.get("gender", user.gender)
    user.address = data.get("address", user.address)
    user.avatar = data.get("avatar", user.avatar)
    user.role = data.get("role", user.role)
    
    user.updated_at = datetime.utcnow()

    db.session.commit()

    return jsonify(user.to_json()), 200 




# Api cho khách hàng

# trả vè danh sách khách hàng
@app.route("/api/customers", methods=["GET"])
def get_all_customer():
    list_customer=Customer.query.all()
    result=[customer.to_json() for customer in list_customer ]
    return  jsonify(result), 200


@app.route("/api/customers")
def get_customer():
    full_name=request.get("full_name")
    id_number=request.get("id_number")
    



