from flask import Flask, render_template, request, jsonify
from flask_sqlalchemy import SQLAlchemy
import os

app = Flask(__name__)
# Use a secure secret key, defaulting to a random one if not set
app.secret_key = os.environ.get("SECRET_KEY", os.urandom(24))
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///todolist.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
db = SQLAlchemy(app)

class Todo(db.Model):
    __tablename__ = "todolist"
    id = db.Column(db.Integer, primary_key=True)
    content = db.Column(db.String(200), nullable=False)
    # Using 'completed' boolean or string state. Sticking to string for compatibility but cleaning it up.
    # Original used "completed" or "". Let's simplify to boolean in logic but store as string if needed, 
    # or better, just use a boolean for clean new implementation? 
    # The plan mentioned "content/comp logic". Let's use a nice status string: 'pending', 'completed'.
    status = db.Column(db.String(20), default="pending") 

    def to_dict(self):
        return {
            'id': self.id,
            'content': self.content,
            'status': self.status
        }

# Ensure DB exists
with app.app_context():
    db.create_all()

@app.route('/')
def index():
    return render_template("index.html")

@app.route('/api/todos', methods=['GET'])
def get_todos():
    todos = Todo.query.order_by(Todo.id.desc()).all()
    return jsonify([todo.to_dict() for todo in todos])

@app.route('/api/todos/add', methods=['POST'])
def add_todo():
    data = request.get_json()
    content = data.get('content')
    if not content:
        return jsonify({'error': 'Content is required'}), 400
    
    new_item = Todo(content=content, status="pending")
    db.session.add(new_item)
    db.session.commit()
    return jsonify(new_item.to_dict()), 201

@app.route('/api/todos/<int:todo_id>/toggle', methods=['POST'])
def toggle_todo(todo_id):
    todo = Todo.query.get_or_404(todo_id)
    todo.status = "completed" if todo.status == "pending" else "pending"
    db.session.commit()
    return jsonify(todo.to_dict())

@app.route('/api/todos/<int:todo_id>/delete', methods=['DELETE'])
def delete_todo(todo_id):
    todo = Todo.query.get_or_404(todo_id)
    db.session.delete(todo)
    db.session.commit()
    return jsonify({'message': 'Deleted successfully'})

if __name__ == "__main__":
    app.run(debug=True)