using System.Security.Claims;

namespace WebApi.Extensions.ClaimsPrincipalExtensions;

public static class UserIdExtensions
{
    public static bool TryGetUserId(this ClaimsPrincipal user, out Guid userId)
    {
        userId = Guid.Empty;

        Claim? userIdClaim = user.FindFirst(ClaimTypes.NameIdentifier);

        if (userIdClaim is null)
            return false;

        userId = Guid.Parse(userIdClaim.Value);

        return true;
    }
}
