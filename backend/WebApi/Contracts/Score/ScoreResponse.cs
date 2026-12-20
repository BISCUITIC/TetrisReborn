namespace WebApi.Contracts.Score;

public sealed record ScoreResponse(
    Guid Id,
    int Value,
    DateTime CreatedAt
);
