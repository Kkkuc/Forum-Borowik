Forum Borowik

Karole dwa


remember to use
```bash
dotnet restore
```
(rider does it automaticly)
Migration how to is in `Infrastructure/README.md`

to make Jwt work we need to generate key

## Windows
```bash
cd API
dotnet user-secrets init
$bytes = New-Object byte[] 64
[System.Security.Cryptography.RandomNumberGenerator]::Create().GetBytes($bytes)
dotnet user-secrets set "JwtSettings:Key" ([Convert]::ToBase64String($bytes))
```
## Linux //test this 
```bash
cd API
dotnet user-secrets init
dotnet user-secrets set "JwtSettings:Key" "$(openssl rand -base64 64 | tr -d '\n')"
```

In TODO.MD