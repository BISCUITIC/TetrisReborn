namespace WebApi.Contracts.Auth;

public sealed record class RegisterRequest
(
    string UserName,
    string Password
);
