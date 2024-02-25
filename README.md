# HotCourier Management System

HotCourier Management System frontend is built with React, offering a modern and intuitive user interface for managing courier services. It provides access to various features such as package management, activity logging, profile settings, user management, and assignment tracking. With its responsive design and efficient user experience, HotCourier Management System frontend simplifies the management of courier services for users.

---

## Features

- **Package Management:** Manage packages efficiently with features like creating, updating, and deleting packages.
- **User Management:** Easily manage users, including creation, editing, and deletion of user accounts.
- **Package Assignement:** Assign packages to users or delivery personnel for efficient handling and tracking.
- **Dashboard:** Access a comprehensive dashboard providing an overview of key metrics and activities.
- **Notification Handling:** Receive and manage notifications related to package updates, user actions, and system events.
- **Profile Settings:** Customize user profiles with options for updating personal information and preferences.
- **Activity Log:** View a detailed log of user activities, package movements, and system events for auditing and tracking purposes.

---

## Installation

1.  **Clone the repository:**

    ```
    git clone https://github.com/taboz-tech/hotCourier.git
    ```

2.  **Install dependencies:**

    ```
    cd hotCourier
    npm install
    ```

3.  **Set up environment variables:**

        Create a `.env` file in the root directory and add the following variables:

        ```
        REACT_APP_VERSION = $$
        GENERATE_SOURCEMAP = false
        REACT_APP_PORT=3060
        REACT_APP_API_BASE_URL=http://localhost:3061/hotCourier
        REACT_APP_SOCKET_SERVER_URL=http://localhost:3061

        ```

4.  **Start the server:**

    ```
    npm start
    ```

    The server will start running on http://localhost:3060 by default.

---

## HTTP Status Codes

### 2xx Success

- **200 OK:** The request was successful.
- **201 Created:** The request was successful, and a new resource was created.

### 4xx Client Errors

- **400 Bad Request:** The server cannot process the request due to a client error.
- **401 Unauthorized:** The request requires user authentication.
- **403 Forbidden:** The server understood the request, but the server refuses to authorize it.
- **404 Not Found:** The requested resource could not be found on the server.

---

## Contributing

Pull requests are welcome. For major changes, please open an issue first to discuss what you would like to change.

---

## License

This project is licensed under a Creative Commons Attribution-NonCommercial-NoDerivatives 4.0 International License. For more details, see the [LICENSE](LICENSE) file.

---

## Credits

- **Author:** Tavonga Mafura
- **Email:** mafuratavonga@gmail.com
  2xx Success:

200 OK: The request was successful.
201 Created: The request was successful, and a new resource was created.

4xx Client Errors:

400 Bad Request: The server cannot process the request due to a client error.
401 Unauthorized: The request requires user authentication.
403 Forbidden: The server understood the request, but the server refuses to authorize it.
404 Not Found: The requested resource could not be found on the server.
