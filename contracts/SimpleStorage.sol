
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.17;

contract SimpleStorage {

    string private storedData;

    // Store or update data
    function setData(string memory _data) public {
        storedData = _data;
    }

    // Retrieve stored data
    function getData() public view returns (string memory) {
        return storedData;
    }
}
