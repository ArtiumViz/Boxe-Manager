// Test script per verificare la funzione generateOneLineRecord
const { generateOneLineRecord } = require('./lib/record-utils.ts');

console.log('Test della funzione generateOneLineRecord:');
console.log('Record completo:', generateOneLineRecord(29, 5, 2, 10));
console.log('Con null:', generateOneLineRecord(null, 5, 2, 10));
console.log('Con undefined:', generateOneLineRecord(29, undefined, 2, 10));
console.log('Con zero:', generateOneLineRecord(0, 5, 2, 10));
console.log('Tutti vuoti:', generateOneLineRecord(null, null, null, null));
