import * as userController from "@controllers/userController";
import { UserDAO } from "@dao/UserDAO";
import { UserType } from "@models/UserType";
import { UserRepository } from "@repositories/UserRepository";

jest.mock("@repositories/UserRepository");

describe("UserController integration", () => {
  it("get User: mapperService integration", async () => {
    const fakeUserDAO: UserDAO = {
      username: "testuser",
      password: "secret",
      type: UserType.Operator
    };

    const expectedDTO = {
      username: fakeUserDAO.username,
      type: fakeUserDAO.type
    };

    (UserRepository as jest.Mock).mockImplementation(() => ({
      getUserByUsername: jest.fn().mockResolvedValue(fakeUserDAO)
    }));

    const result = await userController.getUser("testuser");

    expect(result).toEqual({
      username: expectedDTO.username,
      type: expectedDTO.type
    });
    expect(result).not.toHaveProperty("password");
  });

  //get all
  it("get All Users: mapperService integration", async () => {
    const fakeUsersDAO: UserDAO[] = [
      {
        username: "testuser1",
        password: "test1",
        type: UserType.Operator
      },
      {
        username: "testuser2",
        password: "test2",
        type: UserType.Admin
      }
    ];
    const expectedDTOs = fakeUsersDAO.map(user => ({
      username: user.username,
      type: user.type
    }));
    (UserRepository as jest.Mock).mockImplementation(() => ({
      getAllUsers: jest.fn().mockResolvedValue(fakeUsersDAO)
    }));
    const result = await userController.getAllUsers();
    expect(result).toEqual(expectedDTOs);
    result.forEach(user => {
      expect(user).not.toHaveProperty("password");
    });
  });

  //get a user by username
  it("create User: mapperService integration", async () => {
    const newUser = {
      username: "newuser",
      password: "newpassword",
      type: UserType.Operator
    };

    const myExpect = jest.fn().mockResolvedValue(newUser);
    (UserRepository as jest.Mock).mockImplementation(() => ({
      createUser: myExpect
    }));

    await userController.createUser(newUser);

    expect(myExpect).toHaveBeenCalledWith(
      newUser.username,
      newUser.password,
      newUser.type
    );
  });

  //delete a user by username
  it("delete User: mapperService integration", async () => {
    const usernameToDelete = "userToDelete";

    const myExpect = jest.fn().mockResolvedValue(undefined);
    (UserRepository as jest.Mock).mockImplementation(() => ({
      deleteUser: myExpect
    }));

    await userController.deleteUser(usernameToDelete);

    expect(myExpect).toHaveBeenCalledWith(usernameToDelete);
  });

  //create a user
  it("create User: mapperService integration with password", async () => {
    const newUser = {
      username: "newuser",
      password: "newpassword",
      type: UserType.Operator
    };

    const myExpect = jest.fn().mockResolvedValue(newUser);
    (UserRepository as jest.Mock).mockImplementation(() => ({
      createUser: myExpect
    }));

    await userController.createUser(newUser);

    expect(myExpect).toHaveBeenCalledWith(
      newUser.username,
      newUser.password,
      newUser.type
    );
  });
  
});
