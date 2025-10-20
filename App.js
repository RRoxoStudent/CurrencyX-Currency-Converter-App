import { StatusBar } from "expo-status-bar";
import {
  KeyboardAvoidingView,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
  Platform,
} from "react-native";
import { Button } from "./src/components/button";
import { styles } from "./src/App.styles";
import { currencies } from "./src/constants/currencies";
import { Input } from "./src/components/input";
import { ResultCard } from "./src/components/resultCard";
import { exchangeRateApi } from "./src/services/api";

import { useState } from "react";

import { convertCurrency } from "./src/utils/convertCurrency";
import { ActivityIndicator } from "react-native";

export default function App() {
  const [amount, setAmount] = useState("");
  const [fromCurrency, setFromCurrency] = useState("USD");
  const [toCurrency, setToCurrency] = useState("BRL");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [exchangeRate, setExchangeRate] = useState(null);
  async function fetchExchangeRate() {
    if (!amount) {
      alert("Enter a value to convert.");
      return;
    }

    try {
      setLoading(true);
      const data = await exchangeRateApi(fromCurrency);
      const rate = data.rates[toCurrency];
      const convertedAmount = convertCurrency(amount, rate);

      setExchangeRate(rate);
      setResult(convertedAmount);
    } catch (error) {
      alert("Error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  function swapCurrency() {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
    setResult("");
  }
  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView style={styles.ScrollView}>
        <View style={styles.content}>
          <StatusBar style="light" />

          <View style={styles.header}>
            <Text style={styles.title}>💱 CurrencyX</Text>
            <Text style={styles.subtitle}>
              Convert values between different currencies
            </Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.label}>From</Text>
            <View style={styles.currencyGrid}>
              {currencies.map((currency) => (
                <Button
                  variant="primary"
                  key={currency.code}
                  currency={currency}
                  onPress={() => setFromCurrency(currency.code)}
                  isSelected={fromCurrency === currency.code}
                />
              ))}
            </View>

            <Text style={styles.label}>Enter the amount to convert:</Text>
            <View>
              <Input
                label="Value: "
                value={amount}
                onChangeText={setAmount}
              ></Input>

              <TouchableOpacity
                style={styles.swapButton}
                onPress={swapCurrency}
              >
                <Text style={styles.swapButtonText}>↑↓</Text>
              </TouchableOpacity>
            </View>

            <Text style={styles.label}>To</Text>
            <View style={styles.currencyGrid}>
              {currencies.map((currency) => (
                <Button
                  variant="secondary"
                  key={currency.code}
                  currency={currency}
                  onPress={() => setToCurrency(currency.code)}
                  isSelected={toCurrency === currency.code}
                />
              ))}
            </View>
          </View>

          <TouchableOpacity
            style={[
              styles.convertButton,
              (!amount || loading) && styles.convertButtonDisabled,
            ]}
            onPress={fetchExchangeRate}
            disabled={!amount || loading}
          >
            {loading ? (
              <ActivityIndicator color="white" />
            ) : (
              <Text style={styles.swapButtonText}>Convert</Text>
            )}
          </TouchableOpacity>

          <ResultCard
            exchangeRate={exchangeRate}
            result={result}
            fromCurrency={fromCurrency}
            toCurrency={toCurrency}
            currencies={currencies}
          ></ResultCard>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
