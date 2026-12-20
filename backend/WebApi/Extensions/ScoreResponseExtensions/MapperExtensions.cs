using WebApi.Contracts.Score;
using Domain.Entities;

namespace WebApi.Extensions.ScoreResponseExtensions;

public static class MapperExtensions
{
    public static ScoreResponse ToScoreResponse(this Score score)
    {
        return new ScoreResponse(score.Id, score.Value, score.CreatedAt);
    }
}
