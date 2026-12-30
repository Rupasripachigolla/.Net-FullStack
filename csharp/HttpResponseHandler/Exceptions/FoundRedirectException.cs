namespace HttpResponseHandler.Exceptions;

public class FoundRedirectException : RedirectionException
{
    public FoundRedirectException(string url, string redirectUrl)
        : base(302, "Found", url, redirectUrl,
          "Temporary redirect found.")
    {
    }
}