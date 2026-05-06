import { StyleSheet, Text, View, Button, ScrollView, TextInput, FlatList } from 'react-native';
import {useState, useEffect} from 'react';

import Lembrete from './src/componentes/Lembrete';
import LembreteDAO, { obterTodos } from './src/dao/LembreteDAO';

export default function App() {
  const [lembretes, setLembretes] = useState([]);
  const [titulo, setTitulo] = useState('');
  const [conteudo, setConteudo] = useState('');
  
  //Inicialização do banco de dados
  useEffect(() => {
    async function iniciarBanco(){
      await LembreteDAO.init();      
    }
    iniciarBanco();
  }, [])

  function salvarLembrete(){
    //Verifica se o titulo nao esta em branco
    if (titulo.trim() === ''){
      return;
    }
    //Cria um objeto para o novo lembrete
    const novoLembrete = {
      id : Date.now().toString(),
      titulo : titulo,
      conteudo : conteudo,
      dataCriacao : new Date().toISOString(),
    };
    //Gravando o novo lembrete na lista
    setLembretes(lista => [...lista, novoLembrete]);
    //Limpra os dados
    setTitulo('');
    setConteudo('');
  }

  function finalizarLembrete(id, novoStatus){
    setLembretes(lista => lista.map(item => item.id === id 
                    ? {...item, finalizado : novoStatus} 
                    : item));
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Minhas Tarefas</Text>
      <ScrollView>
        <View style={styles.inputContainer}>
          <TextInput 
            style={styles.input}
            onChangeText={setTitulo}
            value={titulo}
            placeholder='Titulo'/>
          
          <TextInput 
            style={styles.input}
            onChangeText={setConteudo}
            value={conteudo}
            placeholder='Conteúdo'/>
          
          <Button title='Adicionar' onPress={salvarLembrete}/>
        </View>
      </ScrollView>

      <FlatList 
        data={lembretes}
        keyExtractor={item => item.id}
        renderItem={({item}) => (
          <Lembrete item={item} onFinalizar={finalizarLembrete}/>
        )}/>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1, backgroundColor: '#fff', padding: 20,
  }, titulo: {
    fontSize: 24, fontWeight: 'bold', textAlign: 'center', marginBlock: 20,
  }, inputContainer: {
    padding: 15, borderRadius: 5, marginBottom: 20,
  }, input: {
    height: 40, borderColor: 'gray', borderWidth: 1, marginBottom: 10, padding: 10, 
    borderRadius: 5,
  }
});
