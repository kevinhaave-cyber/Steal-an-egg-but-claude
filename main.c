#include <windows.h>
#include <shellapi.h>
#include <stdio.h>
#include "page.h"
int WINAPI wWinMain(HINSTANCE h,HINSTANCE p,PWSTR c,int n){
 wchar_t f[MAX_PATH],a[MAX_PATH+64];GetTempPathW(MAX_PATH,f);wcscat(f,L"Eggroverne.html");
 FILE*o=_wfopen(f,L"wb");if(!o){MessageBoxW(0,L"Kunne ikke starte spillet.",L"Eggrøverne",0);return 1;}
 fwrite(page,1,sizeof page,o);fclose(o);
 wchar_t u[MAX_PATH+16];wcscpy(u,L"file:///");wcscat(u,f);for(wchar_t*q=u;*q;q++)if(*q==L'\\')*q=L'/';
 swprintf(a,MAX_PATH+64,L"--app=\"%ls\" --start-maximized",u);
 if((INT_PTR)ShellExecuteW(0,L"open",L"msedge.exe",a,0,SW_SHOWMAXIMIZED)<=32)ShellExecuteW(0,L"open",f,0,0,SW_SHOWMAXIMIZED);
 return 0;}
