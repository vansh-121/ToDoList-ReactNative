import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { StatusBar } from 'expo-status-bar';
import TodoListScreen from './src/screens/TodoListScreen';
import AddEditTodoScreen from './src/screens/AddEditTodoScreen';

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="auto" />
      <Stack.Navigator initialRouteName="TodoList">
        <Stack.Screen 
          name="TodoList" 
          component={TodoListScreen} 
          options={{ title: 'My Todos' }}
        />
        <Stack.Screen 
          name="AddEditTodo" 
          component={AddEditTodoScreen} 
          options={({ route }) => ({
            title: route.params?.todo ? 'Edit Todo' : 'Add Todo'
          })}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
