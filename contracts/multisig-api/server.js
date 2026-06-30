const express = require('express');
const { ethers } = require('ethers');
require('dotenv').config();

const app = express();
app.use(express.json());

const provider = new ethers.JsonRpcProvider(process.env.RPC_URL);
const wallet = new ethers.Wallet(process.env.OWNER_PRIVATE_KEY, provider);

// Clean, Human-Readable ABI format for ethers.js
const contractAbi = [
    "function submitTransaction(address _token, address _to, uint256 _amount) external",
    "function approveTransaction(uint256 _txIndex) external",
    "function executeTransaction(uint256 _txIndex) external",
    "function checkOwnerApproval(uint256 _txIndex, address _owner) external view returns (bool)",
    "function getTransactionCount() external view returns (uint256)",
    "function getTransaction(uint256 _txIndex) external view returns (address token, address to, uint256 amount, bool executed, uint256 approvals)"
];

const multisigContract = new ethers.Contract(
    process.env.CONTRACT_ADDRESS, 
    contractAbi, 
    wallet
);

// --- API ROUTES ---

app.post('/api/multisig/submit', async (req, res) => {
    try {
        const { token, to, amount } = req.body;
        if (!token || !to || !amount) {
            return res.status(400).json({ error: "Missing parameters" });
        }

        const tx = await multisigContract.submitTransaction(token, to, amount);
        const receipt = await tx.wait();

        res.status(200).json({
            message: "Transaction submitted successfully",
            txHash: receipt.hash
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.post('/api/multisig/approve', async (req, res) => {
    try {
        const { txIndex } = req.body;
        if (txIndex === undefined) {
            return res.status(400).json({ error: "Missing transaction index" });
        }

        const tx = await multisigContract.approveTransaction(txIndex);
        const receipt = await tx.wait();

        res.status(200).json({
            message: `Transaction ${txIndex} approved successfully`,
            txHash: receipt.hash
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.post('/api/multisig/execute', async (req, res) => {
    try {
        const { txIndex } = req.body;
        if (txIndex === undefined) {
            return res.status(400).json({ error: "Missing transaction index" });
        }

        const tx = await multisigContract.executeTransaction(txIndex);
        const receipt = await tx.wait();

        res.status(200).json({
            message: `Transaction ${txIndex} executed successfully`,
            txHash: receipt.hash
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.get('/api/multisig/approval-status', async (req, res) => {
    try {
        const { txIndex, owner } = req.query;
        if (txIndex === undefined || !owner) {
            return res.status(400).json({ error: "Missing parameters" });
        }

        const approved = await multisigContract.checkOwnerApproval(txIndex, owner);
        res.status(200).json({ txIndex, owner, approved });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.get('/api/multisig/count', async (req, res) => {
    try {
        const count = await multisigContract.getTransactionCount();
        res.status(200).json({ totalTransactions: count.toString() });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.get('/api/multisig/transaction/:index', async (req, res) => {
    try {
        const index = req.params.index;
        const txData = await multisigContract.getTransaction(index);

        res.status(200).json({
            token: txData.token,
            to: txData.to,
            amount: txData.amount.toString(),
            executed: txData.executed,
            approvals: txData.approvals.toString()
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});