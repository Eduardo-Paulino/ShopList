import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';
import ItemInput from './Components/ItemInput';
import ShopListItem from './Components/ShopListItem';
import { useState } from 'react';


export default function App() {
  const [items, setItems] = useState([
  {
    //id: 'bd7acbea-c1b1-46c2-aed5-3ad53abb28ba',
    id: Math.random().toString(),
    title: 'Pan',
  },
  {
    //id: '3ac68afc-c605-48d3-a4f8-fbd91aa97f63',
    id: Math.random().toString(),
    title: 'Leche',
  },
  {
    //id: '58694a0f-3da1-471f-bd96-145571e29d72',
    id: Math.random().toString(),
    title: 'Jamón',
  },
  ]);
  
  return (
    <View style={styles.container}>
      <View>
        <ItemInput 
        onPress={(enteredItemText) => {
          setItems(currentItems => [
            ...currentItems, 
            {
              id: Math.random().toString(),
              title: enteredItemText,
            }
          ]);
        }}/>
      </View>

      <View style={styles.listContainer}>
        <FlatList 
        data={items}
        renderItem={ 
          //({item}) => (<Text>{item.title}</Text>)
          ({item}) => <ShopListItem title={item.title}/>
        }
        keyExtractor={item => item.id}/>
      </View>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 20,
    paddingVertical: 32,
    gap: 8,
  },
  listContainer: {
    flex: 1,
    backgroundColor: '#ddd'
  },
});
