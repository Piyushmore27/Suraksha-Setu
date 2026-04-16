const fs = require('fs');
const path = require('path');

const DB_DIR = path.join(__dirname);

function getFilePath(collection) {
  return path.join(DB_DIR, `${collection}.json`);
}

function readCollection(collection) {
  const filePath = getFilePath(collection);
  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, JSON.stringify([], null, 2));
    return [];
  }
  const data = fs.readFileSync(filePath, 'utf8');
  return JSON.parse(data);
}

function writeCollection(collection, data) {
  const filePath = getFilePath(collection);
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
}

function findAll(collection) {
  return readCollection(collection);
}

function findById(collection, id) {
  const data = readCollection(collection);
  return data.find(item => item.id === id) || null;
}

function insert(collection, item) {
  const data = readCollection(collection);
  data.push(item);
  writeCollection(collection, data);
  return item;
}

function update(collection, id, updates) {
  const data = readCollection(collection);
  const index = data.findIndex(item => item.id === id);
  if (index === -1) return null;
  data[index] = { ...data[index], ...updates };
  writeCollection(collection, data);
  return data[index];
}

function remove(collection, id) {
  const data = readCollection(collection);
  const index = data.findIndex(item => item.id === id);
  if (index === -1) return false;
  data.splice(index, 1);
  writeCollection(collection, data);
  return true;
}

function findWhere(collection, predicate) {
  const data = readCollection(collection);
  return data.filter(predicate);
}

module.exports = { findAll, findById, insert, update, remove, findWhere, readCollection, writeCollection };
