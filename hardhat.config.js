require("@nomicfoundation/hardhat-toolbox");

require("dotenv").config();
/** @type import('hardhat/config').HardhatUserConfig */

const GOERLI_URL = "http://127.0.0.1:7545";
const PRIVATE_KEY = "0x306edea98527ab0df4c67b6f9bf08f601c057071f6c78dedd77ddbeafefae9b6";
module.exports = {
  solidity: "0.8.17",
  networks: {
    goerli: {
      url: GOERLI_URL,
      accounts: [PRIVATE_KEY],
    },
  },
};