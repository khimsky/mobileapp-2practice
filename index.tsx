import React, { useState } from 'react';
import {
    StyleSheet,
    Text,
    View,
    TextInput,
    Alert,
    SafeAreaView,
    ScrollView,
    useWindowDimensions,
    KeyboardAvoidingView,
    Platform,
    Pressable,
} from 'react-native';

export default function QuadraticSolverScreen() {
    const { width, height } = useWindowDimensions();
    const isLandscape = width > height; // Определяем ориентацию

    const [a, setA] = useState('');
    const [b, setB] = useState('');
    const [c, setC] = useState('');
    const [x1, setX1] = useState('');
    const [x2, setX2] = useState('');
    const [discriminant, setDiscriminant] = useState<number | null>(null);

    // Универсальный обработчик ввода
    const handleInputChange = (text: string, setter: (val: string) => void) => {
        const normalized = text.replace(',', '.'); // заменяем запятую на точку
        if (/^-?\d*\.?\d*$/.test(normalized)) {
            setter(normalized);
        }
    };

    // Функция вычисления корней
    const calculateRoots = () => {
        const numA = parseFloat(a);
        const numB = parseFloat(b);
        const numC = parseFloat(c);

        if (isNaN(numA) || isNaN(numB) || isNaN(numC)) {
            Alert.alert('Ошибка', 'Пожалуйста, введите корректные числовые значения.');
            return;
        }

        if (numA === 0) {
            Alert.alert('Ошибка', 'Коэффициент "a" не может быть равен нулю.');
            return;
        }

        const dValue = numB * numB - 4 * numA * numC;
        setDiscriminant(dValue);

        if (dValue > 0) {
            const root1 = (-numB + Math.sqrt(dValue)) / (2 * numA);
            const root2 = (-numB - Math.sqrt(dValue)) / (2 * numA);
            setX1(`x₁ = ${root1.toFixed(4)}`);
            setX2(`x₂ = ${root2.toFixed(4)}`);
        } else if (dValue === 0) {
            const root = -numB / (2 * numA);
            setX1(`x = ${root.toFixed(4)}`);
            setX2('');
        } else {
            setX1('Нет реальных корней');
            setX2('');
        }
    };

    const styles = getStyles(isLandscape);

    return (
        <SafeAreaView style={styles.screen}>
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={{ flex: 1 }}
            >
                <ScrollView contentContainerStyle={styles.container}>
                    <View style={styles.card}>
                        <View style={styles.adaptiveContainer}>
                            {/* Левая колонка */}
                            <View style={styles.infoPanel}>
                                <Text style={styles.title}>Решение квадратного уравнения</Text>

                                <View style={styles.formulaContainer}>
                                    <Text style={styles.formulaBase}>ax</Text>
                                    <Text style={styles.formulaExponent}>2</Text>
                                    <Text style={styles.formulaBase}> + bx + c = 0</Text>
                                </View>

                                <View style={styles.resultContainer}>
                                    {discriminant !== null && (
                                        <Text style={styles.discriminantText}>
                                            Дискриминант (D) = {discriminant.toFixed(2)}
                                        </Text>
                                    )}
                                    <Text style={styles.resultText}>{x1}</Text>
                                    <Text style={styles.resultText}>{x2}</Text>
                                </View>
                            </View>

                            {/* Правая колонка */}
                            <View style={styles.inputPanel}>
                                <View style={styles.inputContainer}>
                                    <Text style={styles.label}>a:</Text>
                                    <TextInput
                                        style={styles.input}
                                        keyboardType="numbers-and-punctuation"
                                        value={a}
                                        onChangeText={(text) => handleInputChange(text, setA)}
                                        placeholder="Коэффициент a"
                                    />
                                </View>
                                <View style={styles.inputContainer}>
                                    <Text style={styles.label}>b:</Text>
                                    <TextInput
                                        style={styles.input}
                                        keyboardType="numbers-and-punctuation"
                                        value={b}
                                        onChangeText={(text) => handleInputChange(text, setB)}
                                        placeholder="Коэффициент b"
                                    />
                                </View>
                                <View style={styles.inputContainer}>
                                    <Text style={styles.label}>c:</Text>
                                    <TextInput
                                        style={styles.input}
                                        keyboardType="numbers-and-punctuation"
                                        value={c}
                                        onChangeText={(text) => handleInputChange(text, setC)}
                                        placeholder="Коэффициент c"
                                    />
                                </View>

                                <Pressable style={styles.button} onPress={calculateRoots}>
                                    <Text style={styles.buttonText}>Вычислить</Text>
                                </Pressable>
                            </View>
                        </View>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}

// Динамические стили в зависимости от ориентации
const getStyles = (isLandscape: boolean) =>
    StyleSheet.create({
        screen: { flex: 1, backgroundColor: '#f0f4f7' },
        container: {
            flexGrow: 1,
            justifyContent: 'center',
            alignItems: 'center',
            padding: 16,
        },
        card: {
            width: '100%',
            maxWidth: isLandscape ? 800 : 400,
            backgroundColor: 'white',
            borderRadius: 16,
            padding: 24,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.1,
            shadowRadius: 10,
            elevation: 8,
        },
        adaptiveContainer: {
            flexDirection: isLandscape ? 'row' : 'column',
            justifyContent: 'space-between',
            alignItems: 'center',
        },
        infoPanel: {
            width: isLandscape ? '48%' : '100%',
            alignItems: 'center',
            marginBottom: isLandscape ? 0 : 20,
        },
        inputPanel: {
            width: isLandscape ? '48%' : '100%',
            alignItems: 'center',
        },
        title: {
            fontSize: 28,
            fontWeight: 'bold',
            textAlign: 'center',
            marginBottom: 8,
        },
        formulaContainer: {
            flexDirection: 'row',
            alignItems: 'flex-start',
            justifyContent: 'center',
            marginBottom: 20,
        },
        formulaBase: { fontSize: 20, color: '#555' },
        formulaExponent: { fontSize: 12, lineHeight: 20, color: '#555' },
        inputContainer: {
            flexDirection: 'row',
            alignItems: 'center',
            marginBottom: 16,
            width: '100%',
        },
        label: { fontSize: 18, fontWeight: '500', width: 30 },
        input: {
            flex: 1,
            height: 50,
            borderColor: '#ccc',
            borderWidth: 1,
            borderRadius: 8,
            paddingHorizontal: 16,
            fontSize: 16,
            backgroundColor: '#f8f9fa',
        },
        button: {
            backgroundColor: '#007AFF',
            paddingVertical: 14,
            borderRadius: 8,
            alignItems: 'center',
            marginTop: 10,
            width: '100%',
        },
        buttonText: { color: 'white', fontSize: 18, fontWeight: '600' },
        resultContainer: {
            marginTop: 20,
            paddingTop: 20,
            borderTopWidth: 1,
            borderTopColor: '#eee',
            alignItems: 'center',
            width: '100%',
        },
        discriminantText: { fontSize: 16, color: '#888', marginBottom: 8 },
        resultText: { fontSize: 22, fontWeight: '500', color: '#333', marginTop: 4 },
    });
