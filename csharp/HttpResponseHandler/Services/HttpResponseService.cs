using HttpResponseHandler.Models;
using HttpResponseHandler.Exceptions;

namespace HttpResponseHandler.Services;

public class HttpResponseService
{
    private static int totalRequests;
    private static int successCount;
    private static int redirectCount;
    private static int clientErrorCount;
    private static int serverErrorCount;

    private readonly List<string> requestHistory = new();

    public ApiResponse ProcessRequest(int statusCode, string requestUrl)
    {
        totalRequests++;

        try
        {
            ValidateRequest(requestUrl);

            ApiResponse response = HandleResponse(statusCode, requestUrl);

            successCount++;
            requestHistory.Add($"{statusCode} - {response.StatusName}");

            DisplayResponse(response);

            return response;
        }
        catch (RedirectionException ex)
        {
            redirectCount++;
            requestHistory.Add($"{ex.StatusCode} - {ex.StatusName}");
            throw;
        }
        catch (ClientErrorException ex)
        {
            clientErrorCount++;
            requestHistory.Add($"{ex.StatusCode} - {ex.StatusName}");
            throw;
        }
        catch (ServerErrorException ex)
        {
            serverErrorCount++;
            requestHistory.Add($"{ex.StatusCode} - {ex.StatusName}");
            throw;
        }
        catch (HttpResponseException ex)
        {
            requestHistory.Add($"{ex.StatusCode} - {ex.StatusName}");
            throw;
        }
        finally
        {
            Console.WriteLine("\nRequest processing completed.");
            Console.WriteLine($"Timestamp: {DateTime.Now}");
            Console.WriteLine($"Total requests processed: {totalRequests}");
        }
    }

    public ApiResponse HandleResponse(int statusCode, string requestUrl)
    {
        switch (statusCode)
        {
            // 2xx Success
            case 200:
                return new ApiResponse(200, "OK",
                    "Request successful.", "User data", DateTime.Now);

            case 201:
                return new ApiResponse(201, "Created",
                    "Resource created successfully.", "New resource", DateTime.Now);

            case 202:
                return new ApiResponse(202, "Accepted",
                    "Request accepted for processing.", null, DateTime.Now);

            case 204:
                return new ApiResponse(204, "No Content",
                    "Request successful. No content returned.", null, DateTime.Now);

            // 3xx Redirection
            case 301:
                throw new MovedPermanentlyException(
                    requestUrl, RedirectRequest("/api/v2/resource"));

            case 302:
                throw new FoundRedirectException(
                    requestUrl, RedirectRequest("/temporary/resource"));

            case 303:
                throw new SeeOtherException(
                    requestUrl, RedirectRequest("/api/result"));

            case 304:
                return new ApiResponse(304, "Not Modified",
                    "Cached response reused.", "Cached data", DateTime.Now);

            case 307:
                throw new TemporaryRedirectException(
                    requestUrl, RedirectRequest("/temporary/api"));

            case 308:
                throw new PermanentRedirectException(
                    requestUrl, RedirectRequest("/permanent/api"));

            // 4xx Client Errors
            case 400:
                ValidateRequest("");
                throw new BadRequestException(requestUrl);

            case 401:
                AuthenticateUser(false);
                throw new UnauthorizedException(requestUrl);

            case 403:
                AuthorizeUser(false);
                throw new ForbiddenException(requestUrl);

            case 404:
                FindResource(false);
                throw new NotFoundException(requestUrl);

            case 405:
                throw new MethodNotAllowedException(requestUrl);

            case 408:
                throw new RequestTimeoutException(requestUrl);

            case 409:
                throw new ConflictException(requestUrl);

            case 422:
                throw new UnprocessableContentException(requestUrl);

            case 429:
                throw new TooManyRequestsException(requestUrl);

            // 5xx Server Errors
            case 500:
                throw new InternalServerErrorException(requestUrl);

            case 501:
                throw new HttpResponseHandler.Exceptions.NotImplementedException(
                    requestUrl);

            case 502:
                throw new BadGatewayException(requestUrl);

            case 503:
                throw new ServiceUnavailableException(requestUrl);

            case 504:
                throw new GatewayTimeoutException(requestUrl);

            default:
                throw new ArgumentOutOfRangeException(
                    nameof(statusCode),
                    statusCode,
                    "Unsupported HTTP status code.");
        }
    }

    public void ValidateRequest(string requestUrl)
    {
        if (string.IsNullOrWhiteSpace(requestUrl))
        {
            throw new BadRequestException(requestUrl ?? "");
        }
    }

    public void AuthenticateUser(bool isAuthenticated)
    {
        if (!isAuthenticated)
        {
            throw new UnauthorizedException("/api/login");
        }

        Console.WriteLine("User authenticated successfully.");
    }

    public void AuthorizeUser(bool isAdmin)
    {
        if (!isAdmin)
        {
            throw new ForbiddenException("/api/admin");
        }

        Console.WriteLine("User is authorized.");
    }

    public void FindResource(bool resourceExists)
    {
        if (!resourceExists)
        {
            throw new NotFoundException("/api/resource");
        }

        Console.WriteLine("Resource found.");
    }

    public string RedirectRequest(string redirectUrl)
    {
        Console.WriteLine($"Redirect destination: {redirectUrl}");
        return redirectUrl;
    }

    public void DisplayResponse(ApiResponse response)
    {
        Console.WriteLine("\n----- HTTP RESPONSE -----");
        Console.WriteLine($"Status Code : {response.StatusCode}");
        Console.WriteLine($"Status Name : {response.StatusName}");
        Console.WriteLine($"Message     : {response.Message}");
        Console.WriteLine($"Data        : {response.Data ?? "No data"}");
        Console.WriteLine($"Timestamp   : {response.Timestamp}");
        Console.WriteLine("-------------------------");
    }

    public void DisplayHistory()
    {
        Console.WriteLine("\n----- REQUEST HISTORY -----");

        if (requestHistory.Count == 0)
        {
            Console.WriteLine("No requests processed yet.");
            return;
        }

        foreach (string item in requestHistory)
        {
            Console.WriteLine(item);
        }
    }

    public (int Total, int Success, int Redirect, int ClientError, int ServerError)
        GetResponseStatistics()
    {
        return (
            totalRequests,
            successCount,
            redirectCount,
            clientErrorCount,
            serverErrorCount
        );
    }

    public void DisplayStatistics()
    {
        var stats = GetResponseStatistics();

        Console.WriteLine("\n----- RESPONSE STATISTICS -----");
        Console.WriteLine($"Total Requests : {stats.Total}");
        Console.WriteLine($"Success        : {stats.Success}");
        Console.WriteLine($"Redirections   : {stats.Redirect}");
        Console.WriteLine($"Client Errors  : {stats.ClientError}");
        Console.WriteLine($"Server Errors  : {stats.ServerError}");
        Console.WriteLine("--------------------------------");
    }
}