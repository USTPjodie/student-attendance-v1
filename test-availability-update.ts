import { storage } from './server/storage';

async function testAvailabilityUpdate() {
  try {
    console.log('Testing availability update...');
    
    // Test data - new availability slots
    const testTimeSlots = [
      {
        day: 'Monday',
        startTime: '10:00:00',
        endTime: '12:00:00'
      },
      {
        day: 'Wednesday',
        startTime: '14:00:00',
        endTime: '16:00:00'
      }
    ];
    
    console.log('Updating availability for teacher ID 1...');
    const result = await storage.updateTeacherAvailability(1, testTimeSlots);
    console.log('Update successful. New availability:', result);
    
    // Verify by fetching the availability
    console.log('Fetching updated availability...');
    const updatedAvailability = await storage.getTeacherAvailability(1);
    console.log('Current availability:', updatedAvailability);
  } catch (error) {
    console.error('Error testing availability update:', error);
  }
}

// Run the test
testAvailabilityUpdate();