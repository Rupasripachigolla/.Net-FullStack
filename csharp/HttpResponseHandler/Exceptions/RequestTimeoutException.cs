namespace HttpResponseHandler.Exceptions;

public class RequestTimeoutException : ClientErrorException
{
    public RequestTimeoutException(string url)
        : base(408, "Request Timeout", url, "Request timed out.")
    {
    }
}