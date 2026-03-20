import * as dotenv from 'dotenv';
dotenv.config();

export const BASE_URL = process.env.BASE_URL || 'https://selenium-prd.firebaseapp.com';
export const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'admin123@gmail.com';
export const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'admin123';