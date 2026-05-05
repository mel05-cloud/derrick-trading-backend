const Crypto = require('../models/Crypto');

// Get all cryptocurrencies
const getAllCrypto = async (req, res) => {
  try {
    const cryptos = await Crypto.find();
    res.status(200).json(cryptos);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get top gainers
const getGainers = async (req, res) => {
  try {
    const gainers = await Crypto.find().sort({ change24h: -1 });
    res.status(200).json(gainers);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get new listings
const getNewListings = async (req, res) => {
  try {
    const newListings = await Crypto.find().sort({ createdAt: -1 });
    res.status(200).json(newListings);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Add new cryptocurrency
const addCrypto = async (req, res) => {
  const { name, symbol, price, image, change24h } = req.body;

  try {
    const crypto = await Crypto.create({
      name,
      symbol,
      price,
      image,
      change24h
    });

    res.status(201).json({ message: 'Cryptocurrency added successfully', crypto });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = { getAllCrypto, getGainers, getNewListings, addCrypto };