import { PlayerRole } from './types';

export const playerPool: { name: string; role: PlayerRole }[] = [
    // Batsmen
    { name: 'A. Sharma', role: PlayerRole.BATSMAN },
    { name: 'B. Das', role: PlayerRole.BATSMAN },
    { name: 'C. Kumar', role: PlayerRole.BATSMAN },
    { name: 'D. Mehta', role: PlayerRole.BATSMAN },
    { name: 'E. Reddy', role: PlayerRole.BATSMAN },
    { name: 'F. Ali', role: PlayerRole.BATSMAN },
    { name: 'G. Iyer', role: PlayerRole.BATSMAN },
    { name: 'H. Patel', role: PlayerRole.BATSMAN },
    { name: 'I. Gupta', role: PlayerRole.BATSMAN },
    { name: 'J. Khan', role: PlayerRole.BATSMAN },
    { name: 'L. Williams', role: PlayerRole.BATSMAN },
    { name: 'M. Taylor', role: PlayerRole.BATSMAN },
    { name: 'N. Edwards', role: PlayerRole.BATSMAN },
    { name: 'O. Peters', role: PlayerRole.BATSMAN },
    
    // Wicketkeepers
    { name: 'K. Verma', role: PlayerRole.WICKETKEEPER },
    { name: 'L. Yadav', role: PlayerRole.WICKETKEEPER },
    { name: 'M. Joshi', role: PlayerRole.WICKETKEEPER },
    { name: 'P. Davis', role: PlayerRole.WICKETKEEPER },
    { name: 'Q. Thomas', role: PlayerRole.WICKETKEEPER },

    // All-rounders
    { name: 'N. Singh', role: PlayerRole.ALL_ROUNDER },
    { name: 'O. Mishra', role: PlayerRole.ALL_ROUNDER },
    { name: 'P. Nair', role: PlayerRole.ALL_ROUNDER },
    { name: 'Q. Shah', role: PlayerRole.ALL_ROUNDER },
    { name: 'R. Kumar', role: PlayerRole.ALL_ROUNDER },
    { name: 'S. Ahmed', role: PlayerRole.ALL_ROUNDER },
    { name: 'T. Menon', role: PlayerRole.ALL_ROUNDER },
    { name: 'R. Clark', role: PlayerRole.ALL_ROUNDER },
    { name: 'S. Lewis', role: PlayerRole.ALL_ROUNDER },
    { name: 'T. Walker', role: PlayerRole.ALL_ROUNDER },

    // Bowlers
    { name: 'U. Pathan', role: PlayerRole.SEAMER },
    { name: 'V. Rao', role: PlayerRole.SEAMER },
    { name: 'W. Desai', role: PlayerRole.SEAMER },
    { name: 'X. Thakur', role: PlayerRole.SEAMER },
    { name: 'Y. Chawla', role: PlayerRole.SPINNER },
    { name: 'Z. Bhatt', role: PlayerRole.SPINNER },
    { name: 'A. Kumar', role: PlayerRole.SEAMER },
    { name: 'B. Sharma', role: PlayerRole.SEAMER },
    { name: 'C. Singh', role: PlayerRole.SEAMER },
    { name: 'D. Patel', role: PlayerRole.SPINNER },
    { name: 'E. Khan', role: PlayerRole.SEAMER },
    { name: 'F. Hasan', role: PlayerRole.SEAMER },
    { name: 'U. Allen', role: PlayerRole.SEAMER },
    { name: 'V. Baker', role: PlayerRole.SEAMER },
    { name: 'W. Cook', role: PlayerRole.SEAMER },
    { name: 'X. Hill', role: PlayerRole.SEAMER },
    { name: 'Y. Scott', role: PlayerRole.SPINNER },
    { name: 'Z. Green', role: PlayerRole.SEAMER },
];