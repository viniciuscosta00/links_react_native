import { colors } from "@/styles/colors";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
        width: "100%",
        alignItems: "center",
        gap: 12,
        paddingHorizontal: 16, // espaçamento lateral
        paddingVertical: 8,    // espaçamento em cima/baixo
    },
    details: {
        flex: 1,
        color: colors.gray[100],
        fontSize: 16,
        fontWeight: "600",
    },
    name:{
        color: colors.gray[100],
        fontSize: 16,
        fontWeight: "600",
    },
    url:{
        color: colors.gray[400],
        fontSize: 14,
    },
})