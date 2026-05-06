//src/dao/LembreteDAO.js
import * as SQLite from 'expo-sqlite';

//Abrir ou criar o banco de dados
async function obterConexao(){
    return await SQLite.openDatabaseAsync('lembretes.bd');
}

//Função utilitaria para executar comandos SQL
function executarQuery(query, params = []){
    return new Promise(async (resolve, reject) => {
        try{
            const db = obterConexao();
            if(query.trim().toUpperCase().startsWith('SELECT')){
                const rows = await db.getAllAsync(query, params);
                resolve(rows);
            }else{
                const resultado = await db.runAsync(query, params);
                resolve(resultado);
            }
        }catch(error){
            console.error('Erro na execução da query: ', error);
            reject(error);
        }
    });
}

export function init(){
    return executarQuery(
        `CREATE TABLE IF NOT EXISTS lembretes(
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            titulo TEXT NOT NULL,
            conteudo TEXT NOT NULL,
            dataCriacao TEXT NOT NULL,
            finalizado INTEGER NOT NULL DEFAULT 0
        );`
    ); 
}

export function adicionar(lembrete){
    return executarQuery(
        `INSERT INTO lembretes (titulo, conteudo, dataCriacao, finalizado)
         VALUES (?, ?, ?, ?); `,
         [lembrete.titulo, lembrete.conteudo, new Date().toISOString(), 0]
    );
}

export function obterTodos(){
    return executarQuery('SELECT * FROM lembretes;');
}