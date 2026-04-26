// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract MangoSupplyChain {

    enum Status { CREATED, STORED, DISPATCHED, RECEIVED, SOLD }

    struct Batch {
        uint id;
        string mangoType;
        uint quantity;
        address farmer;
        address currentOwner;
        Status status;
    }

    uint public batchCount;
    mapping(uint => Batch) public batches;

    // 👨‍🌾 Farmer creates batch
    function createBatch(string memory _type, uint _qty) public {
        batchCount++;

        batches[batchCount] = Batch({
            id: batchCount,
            mangoType: _type,
            quantity: _qty,
            farmer: msg.sender,
            currentOwner: msg.sender,
            status: Status.CREATED
        });
    }

    // 🏬 Warehouse stores batch
    function storeBatch(uint _id) public {
        batches[_id].currentOwner = msg.sender;
        batches[_id].status = Status.STORED;
    }

    // 🚚 Distributor dispatches batch
    function dispatchBatch(uint _id) public {
        batches[_id].currentOwner = msg.sender;
        batches[_id].status = Status.DISPATCHED;
    }

    // 🛒 Retailer receives batch
    function receiveBatch(uint _id) public {
        batches[_id].currentOwner = msg.sender;
        batches[_id].status = Status.RECEIVED;
    }

    // 🏁 Final sale
    function sellBatch(uint _id) public {
        batches[_id].status = Status.SOLD;
    }

    // 🔍 View batch
    function getBatch(uint _id) public view returns (
        uint,
        string memory,
        uint,
        address,
        address,
        Status
    ) {
        Batch memory b = batches[_id];
        return (b.id, b.mangoType, b.quantity, b.farmer, b.currentOwner, b.status);
    }
}