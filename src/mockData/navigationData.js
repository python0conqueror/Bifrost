export const navigationMockData = {
  routes: [
    {
      fromId: 'bldg-1', // Central Library
      toId: 'bldg-2', // Engineering Block
      destinationRoom: 'E-204',
      walkingTime: '3 mins',
      distance: '240 meters',
      steps: [
        { instruction: 'Exit Central Library North Gate towards the Fountain Circle', distance: '50m' },
        { instruction: 'Follow the covered walkway East past the Innovation Hub', distance: '120m' },
        { instruction: 'Enter Engineering Block Ground Floor Main Atrium', distance: '40m' },
        { instruction: 'Take Elevator or Stairs to Floor 1, Turn Left to Room E-204', distance: '30m' },
      ],
    },
    {
      fromId: 'bldg-5', // Student Center
      toId: 'bldg-4', // Auditorium
      destinationRoom: 'Auditorium A1',
      walkingTime: '4 mins',
      distance: '310 meters',
      steps: [
        { instruction: 'Exit Student Center Terrace towards Central Quad', distance: '80m' },
        { instruction: 'Cross the grassy plaza toward the Grand Lawn', distance: '150m' },
        { instruction: 'Main Auditorium A1 Front Entrance is directly ahead', distance: '80m' },
      ],
    },
  ],
};
