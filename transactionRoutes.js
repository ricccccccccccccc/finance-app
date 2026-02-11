app.post('/transactions', async (req, res) => {
    const transaction = new Transaction(req.body);
    const savedTransaction = await transaction.save();
    res.json(savedTransaction);
});
