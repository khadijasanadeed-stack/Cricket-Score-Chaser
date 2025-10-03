import { Team, PlayerRole } from './types';

export const internationalTeams: Team[] = [
  {
    name: 'Afghanistan',
    shortName: 'AFG',
    logo: 'https://upload.wikimedia.org/wikipedia/en/thumb/4/45/Afghanistan_Cricket_Board_logo.svg/1200px-Afghanistan_Cricket_Board_logo.svg.png',
    primaryColor: '#000000',
    secondaryColor: '#D22133',
    type: 'international',
    players: [
      { name: 'H. Zazai', role: PlayerRole.BATSMAN },
      { name: 'R. Gurbaz', role: PlayerRole.WICKETKEEPER },
      { name: 'I. Zadran', role: PlayerRole.BATSMAN },
      { name: 'N. Zadran', role: PlayerRole.BATSMAN },
      { name: 'M. Nabi', role: PlayerRole.ALL_ROUNDER },
      { name: 'R. Khan', role: PlayerRole.ALL_ROUNDER },
      { name: 'A. Omarzai', role: PlayerRole.ALL_ROUNDER },
      { name: 'M. Ur Rahman', role: PlayerRole.SPINNER },
      { name: 'F. Farooqi', role: PlayerRole.SEAMER },
      { name: 'Naveen-ul-Haq', role: PlayerRole.SEAMER },
      { name: 'F. Malik', role: PlayerRole.SEAMER }
    ]
  },
  {
    name: 'Australia',
    shortName: 'AUS',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/88/Flag_of_Australia_%28converted%29.svg/1200px-Flag_of_Australia_%28converted%29.svg.png',
    primaryColor: '#006847',
    secondaryColor: '#FFCD00',
    type: 'international',
    players: [
      { name: 'D. Warner', role: PlayerRole.BATSMAN },
      { name: 'A. Finch', role: PlayerRole.BATSMAN },
      { name: 'S. Smith', role: PlayerRole.BATSMAN },
      { name: 'G. Maxwell', role: PlayerRole.ALL_ROUNDER },
      { name: 'M. Stoinis', role: PlayerRole.ALL_ROUNDER },
      { name: 'Travis Head', role: PlayerRole.BATSMAN },
      { name: 'M. Wade', role: PlayerRole.WICKETKEEPER },
      { name: 'P. Cummins', role: PlayerRole.SEAMER },
      { name: 'M. Starc', role: PlayerRole.SEAMER },
      { name: 'A. Zampa', role: PlayerRole.SPINNER },
      { name: 'J. Hazlewood', role: PlayerRole.SEAMER }
    ]
  },
  {
    name: 'Bangladesh',
    shortName: 'BAN',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f9/Flag_of_Bangladesh.svg/1200px-Flag_of_Bangladesh.svg.png',
    primaryColor: '#006A4E',
    secondaryColor: '#F42A41',
    type: 'international',
    players: [
      { name: 'L. Das', role: PlayerRole.WICKETKEEPER },
      { name: 'N. Sheikh', role: PlayerRole.BATSMAN },
      { name: 'S. Al Hasan', role: PlayerRole.ALL_ROUNDER },
      { name: 'M. Rahim', role: PlayerRole.WICKETKEEPER },
      { name: 'Afif Hossain', role: PlayerRole.BATSMAN },
      { name: 'M. Hossain', role: PlayerRole.ALL_ROUNDER },
      { name: 'Nurul Hasan', role: PlayerRole.WICKETKEEPER },
      { name: 'M. Hasan Miraz', role: PlayerRole.ALL_ROUNDER },
      { name: 'T. Ahmed', role: PlayerRole.SEAMER },
      { name: 'M. Rahman', role: PlayerRole.SEAMER },
      { name: 'S. Islam', role: PlayerRole.SEAMER }
    ]
  },
  {
    name: 'England',
    shortName: 'ENG',
    logo: 'https://upload.wikimedia.org/wikipedia/en/thumb/b/be/Flag_of_England.svg/1200px-Flag_of_England.svg.png',
    primaryColor: '#00247D',
    secondaryColor: '#CF142B',
    type: 'international',
    players: [
      { name: 'J. Buttler', role: PlayerRole.WICKETKEEPER },
      { name: 'A. Hales', role: PlayerRole.BATSMAN },
      { name: 'D. Malan', role: PlayerRole.BATSMAN },
      { name: 'B. Stokes', role: PlayerRole.ALL_ROUNDER },
      { name: 'H. Brook', role: PlayerRole.BATSMAN },
      { name: 'M. Ali', role: PlayerRole.ALL_ROUNDER },
      { name: 'L. Livingstone', role: PlayerRole.ALL_ROUNDER },
      { name: 'S. Curran', role: PlayerRole.ALL_ROUNDER },
      { name: 'C. Woakes', role: PlayerRole.SEAMER },
      { name: 'A. Rashid', role: PlayerRole.SPINNER },
      { name: 'M. Wood', role: PlayerRole.SEAMER }
    ]
  },
  {
    name: 'India',
    shortName: 'IND',
    logo: 'https://upload.wikimedia.org/wikipedia/en/thumb/4/41/Flag_of_India.svg/1200px-Flag_of_India.svg.png',
    primaryColor: '#0084FF',
    secondaryColor: '#FF9933',
    type: 'international',
    players: [
      { name: 'Rohit Sharma', role: PlayerRole.BATSMAN },
      { name: 'Virat Kohli', role: PlayerRole.BATSMAN },
      { name: 'S. Yadav', role: PlayerRole.BATSMAN },
      { name: 'R. Pant', role: PlayerRole.WICKETKEEPER },
      { name: 'H. Pandya', role: PlayerRole.ALL_ROUNDER },
      { name: 'R. Jadeja', role: PlayerRole.ALL_ROUNDER },
      { name: 'A. Patel', role: PlayerRole.ALL_ROUNDER },
      { name: 'B. Kumar', role: PlayerRole.SEAMER },
      { name: 'M. Shami', role: PlayerRole.SEAMER },
      { name: 'J. Bumrah', role: PlayerRole.SEAMER },
      { name: 'Shubman Gill', role: PlayerRole.BATSMAN }
    ]
  },
  {
    name: 'New Zealand',
    shortName: 'NZ',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Flag_of_New_Zealand.svg/1200px-Flag_of_New_Zealand.svg.png',
    primaryColor: '#000000',
    secondaryColor: '#FFFFFF',
    type: 'international',
    players: [
      { name: 'D. Conway', role: PlayerRole.WICKETKEEPER },
      { name: 'F. Allen', role: PlayerRole.BATSMAN },
      { name: 'K. Williamson', role: PlayerRole.BATSMAN },
      { name: 'G. Phillips', role: PlayerRole.BATSMAN },
      { name: 'D. Mitchell', role: PlayerRole.ALL_ROUNDER },
      { name: 'J. Neesham', role: PlayerRole.ALL_ROUNDER },
      { name: 'M. Santner', role: PlayerRole.ALL_ROUNDER },
      { name: 'T. Southee', role: PlayerRole.SEAMER },
      { name: 'L. Ferguson', role: PlayerRole.SEAMER },
      { name: 'I. Sodhi', role: PlayerRole.SPINNER },
      { name: 'T. Boult', role: PlayerRole.SEAMER }
    ]
  },
  {
    name: 'Pakistan',
    shortName: 'PAK',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/32/Flag_of_Pakistan.svg/1200px-Flag_of_Pakistan.svg.png',
    primaryColor: '#006600',
    secondaryColor: '#FFFFFF',
    type: 'international',
    players: [
      { name: 'B. Azam', role: PlayerRole.BATSMAN },
      { name: 'M. Rizwan', role: PlayerRole.WICKETKEEPER },
      { name: 'F. Zaman', role: PlayerRole.BATSMAN },
      { name: 'I. Ahmed', role: PlayerRole.ALL_ROUNDER },
      { name: 'S. Khan', role: PlayerRole.ALL_ROUNDER },
      { name: 'A. Ali', role: PlayerRole.BATSMAN },
      { name: 'M. Nawaz', role: PlayerRole.ALL_ROUNDER },
      { name: 'H. Rauf', role: PlayerRole.SEAMER },
      { name: 'N. Shah', role: PlayerRole.SEAMER },
      { name: 'S. Afridi', role: PlayerRole.SEAMER },
      { name: 'M. Hasnain', role: PlayerRole.SEAMER }
    ]
  },
  {
    name: 'South Africa',
    shortName: 'SA',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/af/Flag_of_South_Africa.svg/1200px-Flag_of_South_Africa.svg.png',
    primaryColor: '#007A4D',
    secondaryColor: '#F2A800',
    type: 'international',
    players: [
      { name: 'Q. de Kock', role: PlayerRole.WICKETKEEPER },
      { name: 'T. Bavuma', role: PlayerRole.BATSMAN },
      { name: 'R. van der Dussen', role: PlayerRole.BATSMAN },
      { name: 'A. Markram', role: PlayerRole.ALL_ROUNDER },
      { name: 'H. Klaasen', role: PlayerRole.WICKETKEEPER },
      { name: 'D. Miller', role: PlayerRole.BATSMAN },
      { name: 'M. Jansen', role: PlayerRole.ALL_ROUNDER },
      { name: 'K. Maharaj', role: PlayerRole.SPINNER },
      { name: 'K. Rabada', role: PlayerRole.SEAMER },
      { name: 'A. Nortje', role: PlayerRole.SEAMER },
      { name: 'L. Ngidi', role: PlayerRole.SEAMER }
    ]
  },
  {
    name: 'Sri Lanka',
    shortName: 'SL',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/11/Flag_of_Sri_Lanka.svg/1200px-Flag_of_Sri_Lanka.svg.png',
    primaryColor: '#00529C',
    secondaryColor: '#FFC000',
    type: 'international',
    players: [
      { name: 'P. Nissanka', role: PlayerRole.BATSMAN },
      { name: 'K. Mendis', role: PlayerRole.WICKETKEEPER },
      { name: 'C. Asalanka', role: PlayerRole.BATSMAN },
      { name: 'D. de Silva', role: PlayerRole.ALL_ROUNDER },
      { name: 'B. Rajapaksa', role: PlayerRole.BATSMAN },
      { name: 'D. Shanaka', role: PlayerRole.ALL_ROUNDER },
      { name: 'W. Hasaranga', role: PlayerRole.ALL_ROUNDER },
      { name: 'C. Karunaratne', role: PlayerRole.SEAMER },
      { name: 'M. Theekshana', role: PlayerRole.SPINNER },
      { name: 'D. Chameera', role: PlayerRole.SEAMER },
      { name: 'L. Kumara', role: PlayerRole.SEAMER }
    ]
  },
  {
    name: 'West Indies',
    shortName: 'WI',
    logo: 'https://upload.wikimedia.org/wikipedia/en/thumb/9/90/West_Indies_Cricket_Board_Logo.svg/1200px-West_Indies_Cricket_Board_Logo.svg.png',
    primaryColor: '#7B0041',
    secondaryColor: '#FDC525',
    type: 'international',
    players: [
      { name: 'B. King', role: PlayerRole.BATSMAN },
      { name: 'K. Mayers', role: PlayerRole.ALL_ROUNDER },
      { name: 'N. Pooran', role: PlayerRole.WICKETKEEPER },
      { name: 'R. Powell', role: PlayerRole.BATSMAN },
      { name: 'S. Hetmyer', role: PlayerRole.BATSMAN },
      { name: 'J. Holder', role: PlayerRole.ALL_ROUNDER },
      { name: 'O. Smith', role: PlayerRole.SEAMER },
      { name: 'A. Hosein', role: PlayerRole.SPINNER },
      { name: 'A. Joseph', role: PlayerRole.SEAMER },
      { name: 'O. McCoy', role: PlayerRole.SEAMER },
      { name: 'S. Cottrell', role: PlayerRole.SEAMER }
    ]
  }
];

export const iplTeams: Team[] = [
  {
    name: 'Chennai Super Kings',
    shortName: 'CSK',
    logo: '🦁',
    primaryColor: '#FDB913',
    secondaryColor: '#0081E5',
    type: 'ipl',
    players: [
      { name: 'R. Gaikwad', role: PlayerRole.BATSMAN },
      { name: 'R. Ravindra', role: PlayerRole.ALL_ROUNDER },
      { name: 'A. Rahane', role: PlayerRole.BATSMAN },
      { name: 'D. Mitchell', role: PlayerRole.ALL_ROUNDER },
      { name: 'S. Dube', role: PlayerRole.ALL_ROUNDER },
      { name: 'R. Jadeja', role: PlayerRole.ALL_ROUNDER },
      { name: 'MS Dhoni', role: PlayerRole.WICKETKEEPER },
      { name: 'M. Santner', role: PlayerRole.ALL_ROUNDER },
      { name: 'D. Chahar', role: PlayerRole.SEAMER },
      { name: 'T. Deshpande', role: PlayerRole.SEAMER },
      { name: 'M. Pathirana', role: PlayerRole.SEAMER }
    ]
  },
  {
    name: 'Delhi Capitals',
    shortName: 'DC',
    logo: '🐯',
    primaryColor: '#004C93',
    secondaryColor: '#EF1E23',
    type: 'ipl',
    players: [
      { name: 'D. Warner', role: PlayerRole.BATSMAN },
      { name: 'J. Fraser-McGurk', role: PlayerRole.BATSMAN },
      { name: 'A. Porel', role: PlayerRole.WICKETKEEPER },
      { name: 'R. Pant', role: PlayerRole.WICKETKEEPER },
      { name: 'T. Stubbs', role: PlayerRole.BATSMAN },
      { name: 'A. Patel', role: PlayerRole.ALL_ROUNDER },
      { name: 'K. Yadav', role: PlayerRole.SPINNER },
      { name: 'M. Kumar', role: PlayerRole.SEAMER },
      { name: 'K. Ahmed', role: PlayerRole.SEAMER },
      { name: 'A. Nortje', role: PlayerRole.SEAMER },
      { name: 'P. Shaw', role: PlayerRole.BATSMAN }
    ]
  },
  {
    name: 'Gujarat Titans',
    shortName: 'GT',
    logo: '⚡️',
    primaryColor: '#1B2133',
    secondaryColor: '#A8D3E4',
    type: 'ipl',
    players: [
      { name: 'S. Gill', role: PlayerRole.BATSMAN },
      { name: 'W. Saha', role: PlayerRole.WICKETKEEPER },
      { name: 'S. Sudharsan', role: PlayerRole.BATSMAN },
      { name: 'D. Miller', role: PlayerRole.BATSMAN },
      { name: 'A. Omarzai', role: PlayerRole.ALL_ROUNDER },
      { name: 'Shahrukh Khan', role: PlayerRole.BATSMAN },
      { name: 'R. Tewatia', role: PlayerRole.ALL_ROUNDER },
      { name: 'R. Khan', role: PlayerRole.ALL_ROUNDER },
      { name: 'U. Yadav', role: PlayerRole.SEAMER },
      { name: 'S. Johnson', role: PlayerRole.SEAMER },
      { name: 'M. Sharma', role: PlayerRole.SEAMER }
    ]
  },
  {
    name: 'Kolkata Knight Riders',
    shortName: 'KKR',
    logo: '⚔️',
    primaryColor: '#3A225D',
    secondaryColor: '#F2A123',
    type: 'ipl',
    players: [
      { name: 'P. Salt', role: PlayerRole.WICKETKEEPER },
      { name: 'S. Narine', role: PlayerRole.ALL_ROUNDER },
      { name: 'V. Iyer', role: PlayerRole.ALL_ROUNDER },
      { name: 'S. Iyer', role: PlayerRole.BATSMAN },
      { name: 'R. Singh', role: PlayerRole.BATSMAN },
      { name: 'A. Russell', role: PlayerRole.ALL_ROUNDER },
      { name: 'Ramandeep Singh', role: PlayerRole.ALL_ROUNDER },
      { name: 'M. Starc', role: PlayerRole.SEAMER },
      { name: 'H. Rana', role: PlayerRole.SEAMER },
      { name: 'V. Chakravarthy', role: PlayerRole.SPINNER },
      { name: 'V. Arora', role: PlayerRole.SEAMER }
    ]
  },
  {
    name: 'Lucknow Super Giants',
    shortName: 'LSG',
    logo: '🦅',
    primaryColor: '#0055A4',
    secondaryColor: '#28A745',
    type: 'ipl',
    players: [
      { name: 'Q. de Kock', role: PlayerRole.WICKETKEEPER },
      { name: 'KL Rahul', role: PlayerRole.WICKETKEEPER },
      { name: 'D. Padikkal', role: PlayerRole.BATSMAN },
      { name: 'M. Stoinis', role: PlayerRole.ALL_ROUNDER },
      { name: 'N. Pooran', role: PlayerRole.WICKETKEEPER },
      { name: 'A. Badoni', role: PlayerRole.BATSMAN },
      { name: 'K. Pandya', role: PlayerRole.ALL_ROUNDER },
      { name: 'R. Bishnoi', role: PlayerRole.SPINNER },
      { name: 'Mohsin Khan', role: PlayerRole.SEAMER },
      { name: 'Naveen-ul-Haq', role: PlayerRole.SEAMER },
      { name: 'Y. Thakur', role: PlayerRole.SEAMER }
    ]
  },
  {
    name: 'Mumbai Indians',
    shortName: 'MI',
    logo: '💙',
    primaryColor: '#004B8D',
    secondaryColor: '#DAA520',
    type: 'ipl',
    players: [
      { name: 'Rohit Sharma', role: PlayerRole.BATSMAN },
      { name: 'I. Kishan', role: PlayerRole.WICKETKEEPER },
      { name: 'S. Yadav', role: PlayerRole.BATSMAN },
      { name: 'Tilak Varma', role: PlayerRole.BATSMAN },
      { name: 'H. Pandya', role: PlayerRole.ALL_ROUNDER },
      { name: 'T. David', role: PlayerRole.BATSMAN },
      { name: 'M. Nabi', role: PlayerRole.ALL_ROUNDER },
      { name: 'G. Coetzee', role: PlayerRole.SEAMER },
      { name: 'P. Chawla', role: PlayerRole.SPINNER },
      { name: 'J. Bumrah', role: PlayerRole.SEAMER },
      { name: 'N. Thushara', role: PlayerRole.SEAMER }
    ]
  },
  {
    name: 'Punjab Kings',
    shortName: 'PBKS',
    logo: '🦁',
    primaryColor: '#DD1F2D',
    secondaryColor: '#FFFFFF',
    type: 'ipl',
    players: [
      { name: 'S. Dhawan', role: PlayerRole.BATSMAN },
      { name: 'J. Bairstow', role: PlayerRole.WICKETKEEPER },
      { name: 'P. Singh', role: PlayerRole.WICKETKEEPER },
      { name: 'R. Rossouw', role: PlayerRole.BATSMAN },
      { name: 'L. Livingstone', role: PlayerRole.ALL_ROUNDER },
      { name: 'Shashank Singh', role: PlayerRole.BATSMAN },
      { name: 'Ashutosh Sharma', role: PlayerRole.BATSMAN },
      { name: 'S. Curran', role: PlayerRole.ALL_ROUNDER },
      { name: 'H. Patel', role: PlayerRole.SEAMER },
      { name: 'K. Rabada', role: PlayerRole.SEAMER },
      { name: 'A. Singh', role: PlayerRole.SEAMER }
    ]
  },
  {
    name: 'Rajasthan Royals',
    shortName: 'RR',
    logo: '👑',
    primaryColor: '#EA1A85',
    secondaryColor: '#004B8C',
    type: 'ipl',
    players: [
      { name: 'Y. Jaiswal', role: PlayerRole.BATSMAN },
      { name: 'J. Buttler', role: PlayerRole.WICKETKEEPER },
      { name: 'S. Samson', role: PlayerRole.WICKETKEEPER },
      { name: 'R. Parag', role: PlayerRole.ALL_ROUNDER },
      { name: 'S. Hetmyer', role: PlayerRole.BATSMAN },
      { name: 'D. Jurel', role: PlayerRole.WICKETKEEPER },
      { name: 'R. Ashwin', role: PlayerRole.ALL_ROUNDER },
      { name: 'T. Boult', role: PlayerRole.SEAMER },
      { name: 'A. Khan', role: PlayerRole.SEAMER },
      { name: 'S. Sharma', role: PlayerRole.SEAMER },
      { name: 'Y. Chahal', role: PlayerRole.SPINNER }
    ]
  },
  {
    name: 'Royal Challengers Bangalore',
    shortName: 'RCB',
    logo: '🦁',
    primaryColor: '#EC1C24',
    secondaryColor: '#2B2A29',
    type: 'ipl',
    players: [
      { name: 'V. Kohli', role: PlayerRole.BATSMAN },
      { name: 'F. du Plessis', role: PlayerRole.BATSMAN },
      { name: 'W. Jacks', role: PlayerRole.ALL_ROUNDER },
      { name: 'R. Patidar', role: PlayerRole.BATSMAN },
      { name: 'C. Green', role: PlayerRole.ALL_ROUNDER },
      { name: 'D. Karthik', role: PlayerRole.WICKETKEEPER },
      { name: 'M. Lomror', role: PlayerRole.BATSMAN },
      { name: 'K. Sharma', role: PlayerRole.SPINNER },
      { name: 'Y. Dayal', role: PlayerRole.SEAMER },
      { name: 'M. Siraj', role: PlayerRole.SEAMER },
      { name: 'L. Ferguson', role: PlayerRole.SEAMER }
    ]
  },
  {
    name: 'Sunrisers Hyderabad',
    shortName: 'SRH',
    logo: '☀️',
    primaryColor: '#FF822A',
    secondaryColor: '#000000',
    type: 'ipl',
    players: [
      { name: 'T. Head', role: PlayerRole.BATSMAN },
      { name: 'A. Sharma', role: PlayerRole.ALL_ROUNDER },
      { name: 'A. Markram', role: PlayerRole.BATSMAN },
      { name: 'H. Klaasen', role: PlayerRole.WICKETKEEPER },
      { name: 'N. Reddy', role: PlayerRole.ALL_ROUNDER },
      { name: 'Shahbaz Ahmed', role: PlayerRole.ALL_ROUNDER },
      { name: 'P. Cummins', role: PlayerRole.SEAMER },
      { name: 'B. Kumar', role: PlayerRole.SEAMER },
      { name: 'J. Unadkat', role: PlayerRole.SEAMER },
      { name: 'T. Natarajan', role: PlayerRole.SEAMER },
      { name: 'M. Markande', role: PlayerRole.SPINNER }
    ]
  }
];

export const pslTeams: Team[] = [
  {
    name: 'Islamabad United',
    shortName: 'IU',
    logo: '🦁',
    primaryColor: '#E41E26',
    secondaryColor: '#F7941D',
    type: 'psl',
    players: [
      { name: 'C. Munro', role: PlayerRole.BATSMAN },
      { name: 'A. Hales', role: PlayerRole.BATSMAN },
      { name: 'S. Khan', role: PlayerRole.ALL_ROUNDER },
      { name: 'Agha Salman', role: PlayerRole.ALL_ROUNDER },
      { name: 'A. Khan', role: PlayerRole.WICKETKEEPER },
      { name: 'I. Wasim', role: PlayerRole.ALL_ROUNDER },
      { name: 'J. Cox', role: PlayerRole.WICKETKEEPER },
      { name: 'F. Ashraf', role: PlayerRole.ALL_ROUNDER },
      { name: 'N. Shah', role: PlayerRole.SEAMER },
      { name: 'H. Ali', role: PlayerRole.SEAMER },
      { name: 'U. Shah', role: PlayerRole.SPINNER }
    ]
  },
  {
    name: 'Karachi Kings',
    shortName: 'KK',
    logo: '👑',
    primaryColor: '#0054A6',
    secondaryColor: '#D41E26',
    type: 'psl',
    players: [
      { name: 'S. Masood', role: PlayerRole.BATSMAN },
      { name: 'J. Vince', role: PlayerRole.BATSMAN },
      { name: 'M. Akhlaq', role: PlayerRole.WICKETKEEPER },
      { name: 'S. Malik', role: PlayerRole.ALL_ROUNDER },
      { name: 'K. Pollard', role: PlayerRole.ALL_ROUNDER },
      { name: 'M. Nawaz', role: PlayerRole.ALL_ROUNDER },
      { name: 'D. Sams', role: PlayerRole.ALL_ROUNDER },
      { name: 'H. Ali', role: PlayerRole.SEAMER },
      { name: 'M. Hamza', role: PlayerRole.SEAMER },
      { name: 'T. Shamsi', role: PlayerRole.SPINNER },
      { name: 'M. Amir Khan', role: PlayerRole.SEAMER }
    ]
  },
  {
    name: 'Lahore Qalandars',
    shortName: 'LQ',
    logo: '💚',
    primaryColor: '#009245',
    secondaryColor: '#FFFFFF',
    type: 'psl',
    players: [
      { name: 'S. Farhan', role: PlayerRole.BATSMAN },
      { name: 'F. Zaman', role: PlayerRole.BATSMAN },
      { name: 'R. van der Dussen', role: PlayerRole.BATSMAN },
      { name: 'A. Shafique', role: PlayerRole.BATSMAN },
      { name: 'S. Raza', role: PlayerRole.ALL_ROUNDER },
      { name: 'D. Wiese', role: PlayerRole.ALL_ROUNDER },
      { name: 'S. Afridi', role: PlayerRole.SEAMER },
      { name: 'Jahandad Khan', role: PlayerRole.ALL_ROUNDER },
      { name: 'R. Khan', role: PlayerRole.SPINNER },
      { name: 'H. Rauf', role: PlayerRole.SEAMER },
      { name: 'Z. Khan', role: PlayerRole.SEAMER }
    ]
  },
  {
    name: 'Multan Sultans',
    shortName: 'MS',
    logo: '🏹',
    primaryColor: '#00AEEF',
    secondaryColor: '#FFFFFF',
    type: 'psl',
    players: [
      { name: 'M. Rizwan', role: PlayerRole.WICKETKEEPER },
      { name: 'R. Hendricks', role: PlayerRole.BATSMAN },
      { name: 'D. Malan', role: PlayerRole.BATSMAN },
      { name: 'T. Tahir', role: PlayerRole.WICKETKEEPER },
      { name: 'K. Shah', role: PlayerRole.ALL_ROUNDER },
      { name: 'I. Ahmed', role: PlayerRole.ALL_ROUNDER },
      { name: 'D. Willey', role: PlayerRole.ALL_ROUNDER },
      { name: 'C. Jordan', role: PlayerRole.SEAMER },
      { name: 'Abbas Afridi', role: PlayerRole.SEAMER },
      { name: 'Usama Mir', role: PlayerRole.SPINNER },
      { name: 'M. Ali', role: PlayerRole.SEAMER }
    ]
  },
  {
    name: 'Peshawar Zalmi',
    shortName: 'PZ',
    logo: '⚡️',
    primaryColor: '#FFD700',
    secondaryColor: '#000000',
    type: 'psl',
    players: [
      { name: 'S. Ayub', role: PlayerRole.BATSMAN },
      { name: 'B. Azam', role: PlayerRole.BATSMAN },
      { name: 'M. Haris', role: PlayerRole.WICKETKEEPER },
      { name: 'T. Kohler-Cadmore', role: PlayerRole.BATSMAN },
      { name: 'R. Powell', role: PlayerRole.ALL_ROUNDER },
      { name: 'Asif Ali', role: PlayerRole.BATSMAN },
      { name: 'A. Jamal', role: PlayerRole.ALL_ROUNDER },
      { name: 'L. Wood', role: PlayerRole.SEAMER },
      { name: 'Naveen-ul-Haq', role: PlayerRole.SEAMER },
      { name: 'Arif Yaqoob', role: PlayerRole.SPINNER },
      { name: 'S. Irshad', role: PlayerRole.SEAMER }
    ]
  },
  {
    name: 'Quetta Gladiators',
    shortName: 'QG',
    logo: '🛡️',
    primaryColor: '#5D3A94',
    secondaryColor: '#F5B01A',
    type: 'psl',
    players: [
      { name: 'J. Roy', role: PlayerRole.BATSMAN },
      { name: 'Saud Shakeel', role: PlayerRole.BATSMAN },
      { name: 'K. Nafay', role: PlayerRole.BATSMAN },
      { name: 'R. Rossouw', role: PlayerRole.BATSMAN },
      { name: 'S. Ahmed', role: PlayerRole.WICKETKEEPER },
      { name: 'S. Rutherford', role: PlayerRole.ALL_ROUNDER },
      { name: 'A. Hosein', role: PlayerRole.SPINNER },
      { name: 'M. Wasim Jr', role: PlayerRole.ALL_ROUNDER },
      { name: 'M. Amir', role: PlayerRole.SEAMER },
      { name: 'Abrar Ahmed', role: PlayerRole.SPINNER },
      { name: 'Usman Tariq', role: PlayerRole.SPINNER }
    ]
  }
];