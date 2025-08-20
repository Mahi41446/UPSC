// App.js
import React, { useState } from "react";
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  Alert
} from "react-native";
import Feather from "react-native-vector-icons/Feather";
import MaterialIcons from "react-native-vector-icons/MaterialIcons";
import FontAwesome from "react-native-vector-icons/FontAwesome";

export default function App() {
  const [selectedPlan, setSelectedPlan] = useState("1Y");
  const [paymentMethod, setPaymentMethod] = useState("Card");
  const [expandedFAQ, setExpandedFAQ] = useState(null);

  const faqs = [
    { question: "What payment methods do you accept?", answer: "We accept UPI, cards, and net banking." },
    { question: "Can I switch from Free to Paid anytime?", answer: "Yes, you can upgrade anytime from settings." },
    { question: "Do you offer refunds?", answer: "Refunds are offered under special conditions. Please contact support." },
    { question: "Is my data secure?", answer: "Yes, all transactions and data are encrypted." }
  ];

  const handlePayment = () => {
    Alert.alert("Payment", Plan: ${selectedPlan}, Method: ${paymentMethod});
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>

        {/* Unlock Section */}
        <View style={styles.unlockBox}>
          <Feather name="lock" size={24} color="#007bff" />
          <Text style={styles.unlockTitle}>
             🔓Unlock All Schemes — Prelims, Mains & Interview Ready
          </Text>
          <Text style={styles.unlockSubtitle}>
            Get unlimited access to premium resources, updates and guidance.
          </Text>
          <TouchableOpacity style={styles.primaryBtn}>
            <Text style={styles.primaryBtnText}>Get Started</Text>
          </TouchableOpacity>
        </View>

        {/* Free vs Paid */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Free vs Paid Access</Text>
          <View style={styles.tableHeader}>
            <Text style={styles.tableCol}>Feature</Text>
            <Text style={styles.tableCol}>Free</Text>
            <Text style={styles.tableCol}>Paid</Text>
          </View>
          {[
            ["Access scope", "✔ Limited", "✔ All Schemes"],
            ["Prelims materials", "✔ Basic", "✔ Full + Updates"],
            ["Mains materials", "✖", "✔ Full + Notes"],
            ["Interview prep", "✖", "✔ Guidance + Tips"],
            ["Downloads", "✔ Some", "✔ Unlimited"],
          ].map((row, idx) => (
            <View style={styles.tableRow} key={idx}>
              <Text style={styles.tableCol}>{row[0]}</Text>
              <Text style={styles.tableCol}>{row[1]}</Text>
              <Text style={styles.tableCol}>{row[2]}</Text>
            </View>
          ))}
        </View>

        {/* Plan */}
        <View style={styles.planCard}>
          <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
            <Text style={styles.planTitle}>Premium Plan</Text>
            <Text style={styles.badge}>Most Popular</Text>
          </View>
          <Text style={styles.price}>₹ 2999 <Text style={styles.perYear}>/1 Year</Text></Text>
          <View style={styles.benefits}>
            <Text style={styles.benefit}>Prelims — Full Access</Text>
            <Text style={styles.benefit}>Mains — Full Access</Text>
            <Text style={styles.benefit}>Interview Guidance</Text>
            <Text style={styles.benefit}>All Updates Included</Text>
          </View>
          <TouchableOpacity style={styles.primaryBtn}>
            <Text style={styles.primaryBtnText}>Subscribe Now</Text>
          </TouchableOpacity>
          <Text style={styles.smallText}>One-time payment. No hidden fees.</Text>
        </View>

        
        {/* FAQ */}
<View style={styles.card}>
  <Text style={styles.sectionTitle}>FAQ</Text>
  {faqs.map((item, idx) => (
    <View key={idx}>
      <TouchableOpacity
        style={styles.faqItem}
        
      >
        <Text style={styles.faqText}>{item.question}</Text>
        <Text style={styles.faqIcon}>
          {expandedFAQ === idx ? "−" : "+"}
        </Text>
      </TouchableOpacity>
      {expandedFAQ === idx && (
        <Text style={styles.answerText}>{item.answer}</Text>
      )}
    </View>
  ))}
</View>


        {/* Purchase Form */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Complete Your Purchase</Text>
          <TextInput style={styles.input} placeholder="Your name" />
          <TextInput style={styles.input} placeholder="you@example.com" keyboardType="email-address" />
          <TextInput style={styles.input} placeholder="10-digit mobile" keyboardType="phone-pad" />

          {/* Plan Selection */}
          <View style={styles.planSelect}>
            <TouchableOpacity
              style={[styles.planOption, selectedPlan === "1Y" && styles.planOptionSelected]}
              onPress={() => setSelectedPlan("1Y")}
            >
              <Text style={selectedPlan === "1Y" ? styles.planTextSelected : styles.planText}>
                Premium / 1Y
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.planOption, selectedPlan === "2Y" && styles.planOptionSelected]}
              onPress={() => setSelectedPlan("2Y")}
            >
              <Text style={selectedPlan === "2Y" ? styles.planTextSelected : styles.planText}>
                Premium+ / 2Y
              </Text>
            </TouchableOpacity>
          </View>

          {/* Payment Method */}
          <View style={styles.paymentRow}>
  {["UPI", "Card", "NetBanking"].map((method) => (
    <TouchableOpacity
      key={method}
      style={styles.paymentOption}
      onPress={() => setPaymentMethod(method)}
    >
      <Text style={{ marginRight: 5 }}>
        {paymentMethod === method ? "●" : "O"}
      </Text>
      <Text style={styles.paymentText}>{method}</Text>
    </TouchableOpacity>
  ))}
</View>

          {/* Pay Button */}
          <TouchableOpacity style={styles.primaryBtn} onPress={handlePayment}>
            <Text style={styles.primaryBtnText}>Pay ₹2999</Text>
          </TouchableOpacity>
          <Text style={styles.secureText}>
            <Feather name="lock" size={14} /> 100% Secure Payment via your chosen gateway
          </Text>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f8f9fa" },
  unlockBox: { padding: 20, backgroundColor: "#fff", alignItems: "center", marginBottom: 10 },
  unlockTitle: { fontSize: 16, fontWeight: "bold", textAlign: "center", marginTop: 10 },
  unlockSubtitle: { fontSize: 14, color: "#555", textAlign: "center", marginVertical: 8 },
  primaryBtn: { backgroundColor: "#007bff", paddingVertical: 12, paddingHorizontal: 20, borderRadius: 8, marginTop: 10, alignItems: "center" },
  primaryBtnText: { color: "#fff", fontWeight: "bold" },
  sectionTitle: { fontSize: 16, fontWeight: "bold", marginBottom: 10 },
  card: { backgroundColor: "#fff", padding: 15, marginBottom: 10, borderRadius: 8 },
  tableHeader: { flexDirection: "row", justifyContent: "space-between", borderBottomWidth: 1, borderColor: "#ccc", paddingBottom: 5 },
  tableCol: { flex: 1, fontSize: 14, textAlign: "center" },
  tableRow: { flexDirection: "row", justifyContent: "space-between", paddingVertical: 6 },
  planCard: { backgroundColor: "#fff", padding: 15, borderRadius: 8, marginBottom: 10 },
  planTitle: { fontSize: 18, fontWeight: "bold" },
  badge: { backgroundColor: "#007bff", color: "#fff", fontSize: 12, paddingHorizontal: 8, paddingVertical: 2, borderRadius: 5 },
  price: { fontSize: 22, fontWeight: "bold", marginVertical: 5 },
  perYear: { fontSize: 14, color: "#555" },
  benefits: { marginVertical: 8 },
  benefit: { fontSize: 14, color: "#333" },
  smallText: { fontSize: 12, color: "#777", textAlign: "center", marginTop: 5 },
  faqItem: { flexDirection: "row", justifyContent: "space-between", paddingVertical: 10, borderBottomWidth: 1, borderColor: "#eee" },
  faqText: { fontSize: 14, color: "#333" },
  answerText: { fontSize: 13, color: "#666", marginVertical: 5, paddingHorizontal: 5 },
  input: { borderWidth: 1, borderColor: "#ccc", borderRadius: 6, padding: 10, marginBottom: 10 },
  planSelect: { flexDirection: "row", justifyContent: "space-between", marginVertical: 10 },
  planOption: { flex: 1, paddingVertical: 10, borderWidth: 1, borderColor: "#ccc", borderRadius: 8, marginHorizontal: 5, alignItems: "center" },
  planOptionSelected: { borderColor: "#007bff", backgroundColor: "#e6f0ff" },
  planText: { color: "#000" },
  planTextSelected: { color: "#007bff", fontWeight: "bold" },
  paymentRow: { flexDirection: "row", justifyContent: "space-around", marginVertical: 10 },
  paymentOption: { flexDirection: "row", alignItems: "center" },
  paymentText: { marginLeft: 6 },
  secureText: { fontSize: 12, color: "#777", textAlign: "center", marginTop: 6 },
  faqIcon: {
  fontSize: 20,
  fontWeight: "bold",
  color: "#000",
},

});