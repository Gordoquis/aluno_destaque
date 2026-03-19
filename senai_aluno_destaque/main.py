from flask import Flask, render_template

app = Flask(__name__)

# Rota principal para carregar o index.html
@app.route('/')
def index():
    # O Flask procura automaticamente na pasta 'templates'
    return render_template('index.html')

# Exemplo de uma rota adicional (ex: uma API ou outra página)
@app.route('/api/dados')
def dados():
    return {"status": "sucesso", "mensagem": "Conectado ao backend!"}

if __name__ == '__main__':
    # debug=True recarrega o servidor automaticamente ao salvar alterações
    app.run(debug=True)