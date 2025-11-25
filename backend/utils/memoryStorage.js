// In-memory storage for when MongoDB is not available
// This allows the app to work without a database

const memoryStorage = {
  users: [],
  returns: [],
  stations: [
    {
_id: '1',
name: 'General Store (Kashmere Gate)',
address: 'Kashmere Gate, New Delhi, Delhi 110006',
city: 'New Delhi',
state: 'Delhi',
zipCode: '110006',
refillTypes: ['Detergent', 'Shampoo', 'Soap'],
hours: '7:00 AM - 11:00 PM'
},
{
_id: '2',
name: 'Local Market Store',
address: 'Near ISBT, Kashmere Gate, New Delhi, Delhi 110006',
city: 'New Delhi',
state: 'Delhi',
zipCode: '110006',
refillTypes: ['Detergent', 'Conditioner', 'Lotion'],
hours: '8:00 AM - 10:00 PM'
},
{
_id: '3',
name: 'Kashmere Gate Supermart',
address: 'Ramlal Chandhok Marg, Kashmere Gate, Delhi 110006',
city: 'New Delhi',
state: 'Delhi',
zipCode: '110006',
refillTypes: ['Detergent', 'Shampoo', 'Soap', 'Conditioner'],
hours: '7:00 AM - 11:00 PM'
}
  ]
};

module.exports = memoryStorage;

