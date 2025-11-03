from flask import Flask, render_template, request, jsonify

app = Flask(__name__)

# Load Pi digits
filename = 'pi_million_digits.txt'
with open(filename) as file_object:
    lines = file_object.readlines()

pi_string = ''
for line in lines:
    pi_string += line.strip()

# Routes
@app.route('/', methods=['GET'])
def index():
    return render_template('index.html')

@app.route('/', methods=['POST'])
def check_birthday():
    data = request.get_json()
    birthday = data['birthday']

    if birthday in pi_string:
        message = f"🎉 Wow! Your birthday {birthday} appears in the digits of π!"
    else:
        message = f"😅 Sorry, your birthday {birthday} was not found in the first million digits of π."

    return jsonify({'message': message})


if __name__ == '__main__':
    app.run(debug=True)
