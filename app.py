from flask import Flask, render_template, request, redirect, url_for

app = Flask(__name__)


# ------------------------------
# ROTA PRINCIPAL (TELA DE LOGIN)
# ------------------------------
@app.route('/')
def login():
    return render_template('login.html')


# ------------------------------
# TRATAR FORMULÁRIO DE LOGIN
# ------------------------------
@app.route('/login', methods=['POST'])
def fazer_login():
    usuario = request.form.get('usuario')
    senha = request.form.get('senha')

    # Login simples só para teste
    if usuario == "admin" and senha == "123":
        return redirect(url_for('painel'))
    else:
        return "Usuário ou senha incorretos"


# ------------------------------
# PAINEL GERAL
# ------------------------------
@app.route('/painel')
def painel():
    return render_template('painel_geral.html')


# ------------------------------
# PACIENTES
# ------------------------------
@app.route('/pacientes')
def pacientes():
    return render_template('pacientes.html')


# ------------------------------
# EXAMES
# ------------------------------
@app.route('/exames')
def exames():
    return render_template('exames.html')


# ------------------------------
# AGENDAMENTOS
# ------------------------------
@app.route('/agendamentos')
def agendamentos():
    return render_template('agendamentos.html')


# ------------------------------
# MÉDICOS
# ------------------------------
@app.route('/medicos')
def medicos():
    return render_template('medicos.html')


# ------------------------------
# RELATÓRIO
# ------------------------------
@app.route('/relatorio')
def relatorio():
    return render_template('relatorio.html')


# ------------------------------
# EXECUTAR SERVIDOR
# ------------------------------
if __name__ == '__main__':
    app.run(debug=True)
