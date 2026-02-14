import React from "react";

interface User {
    username: string;
    description: string;
}

const UserCard = () => {
    return (
        <div className="w-1/4 basis-1/4">
            <div className="box-border size-32 bg-blue-200">
                This is a picture box!
            </div>
            <div className="text-4xl">
                This is username
            </div>
            <div className="text-lg">
                This is description
            </div>
        </div>
    )
}

export default UserCard;