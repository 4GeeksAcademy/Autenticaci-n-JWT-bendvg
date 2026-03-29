from flask import Flask, request, jsonify, url_for, Blueprint
from api.models import db, User
from api.utils import generate_sitemap, APIException
from flask_cors import CORS

api = Blueprint('api', __name__)
CORS(api)


@api.route('/signup', methods=['POST'])
def signup():
    data = request.get_json()

    email = data.get("email")
    password = data.get("password")

    if not email or not password:
        return jsonify({"msg": "Email y password son requeridos"}), 400

    # Verificar si el usuario ya existe
    user = User.query.filter_by(email=email).first()
    if user:
        return jsonify({"msg": "El usuario ya existe"}), 400

    # Crear usuario nuevo
    new_user = User(email=email, password=password, is_active=True)
    db.session.add(new_user)
    db.session.commit()

    return jsonify({"msg": "Usuario creado correctamente"}), 201


@api.route('/hello', methods=['GET'])
def hello():
    return jsonify({"message": "Hola desde el backend"}), 200


@api.route('/login', methods=['POST'])
def login():
    data = request.get_json()

    email = data.get("email")
    password = data.get("password")

    if not email or not password:
        return jsonify({"msg": "Email y password son requeridos"}), 400

    user = User.query.filter_by(email=email, password=password).first()

    if not user:
        return jsonify({"msg": "Credenciales incorrectas"}), 401

    token = str(user.id)

    return jsonify({
        "token": token,
        "user_id": user.id
    }), 200


@api.route('/private', methods=['GET'])
def private():

    auth_header = request.headers.get("Authorization")

    if not auth_header:
        return jsonify({"msg": "Falta token"}), 401

    try:
        token = auth_header.split(" ")[1]
    except:
        return jsonify({"msg": "Formato de token inválido"}), 401

    user = User.query.get(token)

    if not user:
        return jsonify({"msg": "Token inválido"}), 401

    return jsonify({
        "msg": "Acceso concedido",
        "user": user.serialize()
    }), 200
