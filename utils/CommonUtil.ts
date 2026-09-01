// import CryptoJS from 'crypto-js';
// export default class CommonUtils {

//     private secretKey: string;
//     constructor() {
//         if (process.env.SECRET_KEY) {
//             this.secretKey = process.env.SECRET_KEY;
//         } else {
//             throw new Error("Please provide the SECRET_KEY before the test execution....bro !");
//         }
//     }
//     /**
//      * provide the encrypted data from the string .. 
//      * @param data 
//      * @returns
//      */
//     public encryptData(data: string): string {
//         const encryptedData = CryptoJS.AES.encrypt(data, this.secretKey).toString();
//         console.log("Encrypted:", encryptedData);
//         return encryptedData;
//     }
//     public decryptData(encata: string): string {
//         const bytes = CryptoJS.AES.decrypt(encata, this.secretKey);
//         const originalText = bytes.toString(CryptoJS.enc.Utf8);
//         console.log("Decrypted:", originalText);
//         return originalText;
//     }
// }
