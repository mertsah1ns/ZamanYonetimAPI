# Build stage
FROM mcr.microsoft.com/dotnet/sdk:9.0 AS build
WORKDIR /src

# Install Entity Framework tools (SDK stage'de olabilir)
RUN dotnet tool install --global dotnet-ef --version 9.0.0
ENV PATH="${PATH}:/root/.dotnet/tools"

COPY ["ZamanYonetimi.API.csproj", "./"]
RUN dotnet restore "ZamanYonetimi.API.csproj"

COPY . .
RUN dotnet publish "ZamanYonetimi.API.csproj" -c Release -o /app/publish /p:UseAppHost=false

# Runtime stage (BURADA SDK YOK -> EF TOOL KURMA)
FROM mcr.microsoft.com/dotnet/aspnet:9.0 AS final
WORKDIR /app

COPY --from=build /app/publish .

EXPOSE 80
EXPOSE 443

ENV ASPNETCORE_URLS=http://+:80
ENV ASPNETCORE_ENVIRONMENT=Production

ENTRYPOINT ["dotnet", "ZamanYonetimi.API.dll"]
