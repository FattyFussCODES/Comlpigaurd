from flask import Flask, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

@app.route('/')
def home():
    return "SME Broker Compliance & Surveillance Platform - Backend"

@app.route('/api/dashboard')
def dashboard_overview():
    """
    Provides a snapshot of the dashboard overview.
    In a real application, this data would come from a database or a real-time data source.
    """
    dashboard_data = {
        "complianceScore": 87,
        "dailyTransactionVolume": 24000000,  # in INR
        "activeAlerts": 5,
        "riskLevel": "Medium",
        "transactionTrend": [1.8, 2.1, 2.0, 2.4, 2.3, 2.5, 2.4]  # Last 7 days in Cr
    }
    return jsonify(dashboard_data)

@app.route('/api/transactions')
def transaction_feed():
    """
    Provides a list of recent transactions with risk-based color coding.
    """
    transactions = [
        {"id": "TXN1001", "timestamp": "10:45:12", "client": "Client A", "instrument": "RELIANCE", "type": "BUY", "amount": 50000, "risk": "Low"},
        {"id": "TXN1002", "timestamp": "10:45:30", "client": "Client B", "instrument": "TCS", "type": "SELL", "amount": 75000, "risk": "Low"},
        {"id": "TXN1003", "timestamp": "10:46:02", "client": "Client C", "instrument": "HDFCBANK", "type": "BUY", "amount": 120000, "risk": "Medium"},
        {"id": "TXN1004", "timestamp": "10:46:15", "client": "Client A", "instrument": "INFY", "type": "SELL", "amount": 30000, "risk": "Low"},
        {"id": "TXN1005", "timestamp": "10:47:00", "client": "Client D", "instrument": "ITC", "type": "BUY", "amount": 250000, "risk": "High"},
        {"id": "TXN1006", "timestamp": "10:47:45", "client": "Client B", "instrument": "RELIANCE", "type": "BUY", "amount": 90000, "risk": "Low"},
    ]
    return jsonify(transactions)

@app.route('/api/clients')
def client_surveillance():
    clients = [
        {"id": "C001", "name": "Client A", "riskScore": 7, "kycStatus": "Verified", "exposure": 150000},
        {"id": "C002", "name": "Client B", "riskScore": 4, "kycStatus": "Verified", "exposure": 95000},
        {"id": "C003", "name": "Client C", "riskScore": 9, "kycStatus": "Pending", "exposure": 250000},
        {"id": "C004", "name": "Client D", "riskScore": 2, "kycStatus": "Verified", "exposure": 50000},
    ]
    return jsonify(clients)

@app.route('/api/compliance')
def compliance_management():
    compliance_tasks = [
        {"id": "CMP01", "task": "Quarterly Report Submission", "deadline": "2025-09-30", "status": "Pending", "priority": "High"},
        {"id": "CMP02", "task": "AML Training for Staff", "deadline": "2025-10-15", "status": "Completed", "priority": "Medium"},
        {"id": "CMP03", "task": "Internal Audit", "deadline": "2025-11-01", "status": "In Progress", "priority": "High"},
    ]
    return jsonify(compliance_tasks)

@app.route('/api/risk')
def risk_analytics():
    risk_data = {
        "portfolioRisk": "Medium",
        "concentrationRisk": {"RELIANCE": 0.4, "TCS": 0.3, "HDFCBANK": 0.2, "OTHER": 0.1},
        "stressTest": "Pass"
    }
    return jsonify(risk_data)

@app.route('/api/business')
def business_assessment():
    business_data = {
        "monthlyRevenue": 1250000,
        "clientGrowth": 0.08,
        "operationalCost": 450000
    }
    return jsonify(business_data)

@app.route('/api/reports')
def reports():
    reports = [
        {"id": "REP001", "name": "Monthly Compliance Report - Aug 2025", "date": "2025-09-01"},
        {"id": "REP002", "name": "Quarterly Transaction Analysis - Q2 2025", "date": "2025-07-15"},
    ]
    return jsonify(reports)

@app.route('/api/alerts')
def alerts():
    alerts = [
        {"id": "ALT001", "type": "Unusual Volume", "severity": "High", "timestamp": "10:47:00", "details": "Client D bought 250,000 worth of ITC shares."},
        {"id": "ALT002", "type": "KYC Pending", "severity": "Medium", "timestamp": "09:30:00", "details": "Client C has a pending KYC status."},
    ]
    return jsonify(alerts)

if __name__ == '__main__':
    app.run(debug=True)
