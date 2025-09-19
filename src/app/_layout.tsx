import { colors } from "@/styles/colors"
//1 IMPORTAÇÕES FLEXÍVEIS//
import { Stack } from "expo-router"

export default function Layout(){

    const backgroundColor = colors.gray[950]
    //2. DEFININDO A COR DE FUNDO//

    return (<Stack 
    screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor }

        
    }}
    />
)
}