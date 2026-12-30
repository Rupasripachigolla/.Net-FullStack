using HttpResponseHandler.Services;
using HttpResponseHandler.Exceptions;

HttpResponseService service = new HttpResponseService();

bool running = true;

while (running)
{
    Console.WriteLine("\n================================");
    Console.WriteLine("     HTTP RESPONSE HANDLER");
    Console.WriteLine("================================");
    Console.WriteLine("1. Successful Response");
    Console.WriteLine("2. Redirection Response");
    Console.WriteLine("3. Client-Side Error");
    Console.WriteLine("4. Server-Side Error");
    Console.WriteLine("5. Custom HTTP Status Code");
    Console.WriteLine("6. Request History");
    Console.WriteLine("7. Response Statistics");
    Console.WriteLine("8. Exit");
    Console.WriteLine("================================");
    Console.Write("Enter your choice: ");

    if (!int.TryParse(Console.ReadLine(), out int choice))
    {
        Console.WriteLine("Please enter a valid number.");
        continue;
    }

    if (choice == 8)
    {
        running = false;
        Console.WriteLine("Thank you for using HTTP Response Handler!");
        continue;
    }

    if (choice == 6)
    {
        service.DisplayHistory();
        continue;
    }

    if (choice == 7)
    {
        service.DisplayStatistics();
        continue;
    }

    int statusCode;

    switch (choice)
    {
        case 1:
            Console.WriteLine("Success codes: 200, 201, 202, 204");
            statusCode = ReadStatusCode();
            break;

        case 2:
            Console.WriteLine("Redirection codes: 301, 302, 303, 304, 307, 308");
            statusCode = ReadStatusCode();
            break;

        case 3:
            Console.WriteLine("Client error codes: 400, 401, 403, 404, 405, 408, 409, 422, 429");
            statusCode = ReadStatusCode();
            break;

        case 4:
            Console.WriteLine("Server error codes: 500, 501, 502, 503, 504");
            statusCode = ReadStatusCode();
            break;

        case 5:
            Console.Write("Enter custom HTTP status code: ");
            statusCode = ReadStatusCode();
            break;

        default:
            Console.WriteLine("Invalid menu choice.");
            continue;
    }

    Console.Write("Enter request URL: ");
    string url = Console.ReadLine() ?? "";

    try
    {
        service.ProcessRequest(statusCode, url);
    }
    catch (UnauthorizedException ex) when (ex.StatusCode == 401)
    {
        Console.WriteLine($"Authentication required: {ex.Message}");
    }
    catch (TooManyRequestsException ex) when (ex.StatusCode == 429)
    {
        Console.WriteLine($"Rate limit warning: {ex.Message}");
    }
    catch (ServiceUnavailableException ex) when (ex.StatusCode == 503)
    {
        Console.WriteLine($"Service unavailable: {ex.Message}");
    }
    catch (GatewayTimeoutException ex) when (ex.StatusCode == 504)
    {
        Console.WriteLine($"Gateway timeout: {ex.Message}");
    }
    catch (RedirectionException ex)
    {
        Console.WriteLine($"\nRedirection: {ex.StatusCode} - {ex.StatusName}");
        Console.WriteLine($"Message: {ex.Message}");
        Console.WriteLine($"Redirect URL: {ex.RedirectUrl}");
        Console.WriteLine("HTTP method is preserved for 307 and 308.");
    }
    catch (ClientErrorException ex)
    {
        Console.WriteLine($"\nClient Error: {ex.StatusCode} - {ex.StatusName}");
        Console.WriteLine($"Message: {ex.Message}");
        Console.WriteLine($"Request URL: {ex.RequestUrl}");
    }
    catch (ServerErrorException ex)
    {
        Console.WriteLine($"\nServer Error: {ex.StatusCode} - {ex.StatusName}");
        Console.WriteLine($"Message: {ex.Message}");
    }
    catch (HttpResponseException ex)
    {
        Console.WriteLine($"HTTP Error: {ex.StatusCode} - {ex.StatusName}");
    }
    catch (ArgumentOutOfRangeException ex)
    {
        Console.WriteLine($"Unsupported status code: {ex.ActualValue}");
    }
    catch (Exception ex)
    {
        Console.WriteLine($"Unexpected error: {ex.Message}");
    }
}

static int ReadStatusCode()
{
    while (true)
    {
        Console.Write("Enter status code: ");

        if (int.TryParse(Console.ReadLine(), out int code))
        {
            return code;
        }

        Console.WriteLine("Invalid input. Enter a numeric status code.");
    }
}