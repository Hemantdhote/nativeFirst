import { View, Text } from 'react-native'
import React from 'react'
import { NavigationContainer } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import home from '../../home';

const Stack = createNativeStackNavigator<any>();
const RootNavigator = () => {
 
    return (
        <NavigationContainer>
            <Stack.Navigator>
                <Stack.Screen name={"home"} component={home} />
            </Stack.Navigator>
        </NavigationContainer>
    )
}

export default RootNavigator