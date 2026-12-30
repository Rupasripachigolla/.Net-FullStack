namespace HttpResponseHandler.Exceptions;

public class ForbiddenException : ClientErrorException
{
    public ForbiddenException(string url)
        : base(403, "Forbidden", url, "Access denied.")
    {
    }
}