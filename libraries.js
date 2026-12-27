// Справочник заголовков C17, авторские пояснения и примеры.
// Источники: https://metanit.com/c/tutorial/ ; https://en.cppreference.com/c/header
const cLibraries=[
['stdio.h','Ввод, вывод и файлы','printf, fprintf, sprintf, snprintf, scanf, fscanf, sscanf — форматированный обмен; getchar, putchar, fgetc, fputc — символы; fgets, fputs, puts — строки; fopen, freopen, fclose, fflush, fread, fwrite, fseek, ftell, rewind, fgetpos, fsetpos — потоки; feof, ferror, clearerr, perror — диагностика; remove, rename, tmpfile — файлы; FILE, EOF, stdin, stdout, stderr — тип и макросы.',
'#include <stdio.h>\n\nint main(void) {\n    char line[80];\n    if (fgets(line, sizeof line, stdin))\n        printf("%s", line);\n    return 0;\n}', 'Проверяй коды возврата. Не используй gets (удалена из C11) и fflush(stdin). Для scanf ограничивай ширину строки.'],
['stdlib.h','Память, преобразования, сортировка, завершение','malloc, calloc, realloc, free, aligned_alloc — память; strtol, strtoul, strtoll, strtoull, strtod, strtof, strtold — разбор чисел; atoi, atol, atof — преобразования без полноценной диагностики; qsort, bsearch — массивы; abs, labs, llabs, div, ldiv, lldiv — целая арифметика; rand, srand — псевдослучайные числа; exit, _Exit, quick_exit, abort, atexit, at_quick_exit, getenv, system.',
'#include <stdlib.h>\nint *p = malloc(10 * sizeof *p);\nif (p != NULL) {\n    p[0] = 42;\n    free(p);\n}', 'Проверяй размер до выделения. При ошибке realloc с ненулевым размером старый блок сохраняется. rand не подходит для криптографии.'],
['string.h','Строки и необработанные байты','strlen — длина; strcmp, strncmp, strcoll — сравнение; strcpy, strncpy, strcat, strncat — копирование/добавление; strchr, strrchr, strstr, strpbrk, strspn, strcspn — поиск; strtok — разделение; memcpy, memmove, memset, memcmp, memchr — работа с байтами; strerror — описание ошибки; strxfrm — преобразование для сравнения с учётом локали.',
'#include <string.h>\nchar a[16] = "hello";\nsize_t n = strlen(a);\nif (strcmp(a, "hello") == 0) { /* равно */ }', 'strlen не учитывает нулевой байт. memcpy требует неперекрывающихся областей; memmove допускает перекрытие.'],
['math.h','Вещественная математика','sqrt, cbrt, pow, hypot — корни и степени; fabs, fmin, fmax, fdim — величины; sin, cos, tan, asin, acos, atan, atan2 — тригонометрия; exp, exp2, log, log2, log10, log1p — экспоненты и логарифмы; floor, ceil, trunc, round, lround, nearbyint — округление; fmod, remainder, modf, frexp, ldexp — остаток и разложение; isfinite, isnan, isinf, fpclassify, signbit — классификация; erf, tgamma, fma.',
'#include <math.h>\ndouble r = sqrt(25.0);\ndouble angle = atan2(3.0, 4.0);\nint ok = fabs(r - 5.0) < 1e-9;', 'Аргументы тригонометрии — радианы. На Linux с GCC математические функции могут требовать -lm. Проверяй область определения.'],
['ctype.h','Проверка и преобразование символов','isalpha, isdigit, isalnum, isxdigit — классы символов; isupper, islower, isspace, isblank, ispunct, iscntrl, isprint, isgraph — проверки; toupper, tolower — регистр.',
'#include <ctype.h>\nchar ch = \'a\';\nint upper = toupper((unsigned char)ch);', 'Аргумент должен быть EOF либо представимым как unsigned char. Это не универсальная обработка Unicode.'],
['stdint.h','Целые типы заданной ширины','int8_t, int16_t, int32_t, int64_t, uint8_t…uint64_t — точные типы, если реализованы; int_leastN_t, int_fastN_t — минимальная/быстрая ширина; intmax_t, uintmax_t; intptr_t, uintptr_t (необязательные); INT32_MAX, UINT64_MAX, SIZE_MAX — пределы.',
'#include <stdint.h>\nuint32_t flags = UINT32_C(1);\nflags <<= 3;', 'Точные типы доступны, только если реализация поддерживает соответствующее представление. Для печати применяй inttypes.h.'],
['inttypes.h','Форматы и преобразования широких целых','PRId64, PRIu32, SCNd64, SCNu32 и другие макросы форматов; strtoimax, strtoumax — разбор; imaxabs, imaxdiv — арифметика.',
'#include <inttypes.h>\n#include <stdio.h>\nint64_t n = 123;\nprintf("%" PRId64 "\\n", n);', 'Формат должен соответствовать реальному типу переменной.'],
['limits.h','Границы целых типов','CHAR_BIT, CHAR_MIN, CHAR_MAX, SCHAR_MIN, UCHAR_MAX, SHRT_MIN, INT_MIN, INT_MAX, UINT_MAX, LONG_MAX, LLONG_MAX, ULLONG_MAX.',
'#include <limits.h>\nif (x > INT_MAX - 1) { /* нельзя увеличить x */ }', 'Размер int не гарантирован равным четырём байтам. Используй макросы для переносимости.'],
['float.h','Параметры вещественных типов','FLT_MIN, FLT_MAX, DBL_MIN, DBL_MAX, LDBL_MAX; FLT_EPSILON, DBL_EPSILON, LDBL_EPSILON; FLT_DIG, DBL_DIG, DECIMAL_DIG, FLT_RADIX, DBL_MANT_DIG.',
'#include <float.h>\ndouble eps = DBL_EPSILON;', 'DBL_MIN — минимальное положительное нормальное число, не самое отрицательное значение. EPSILON не является универсальным допуском для сравнения.'],
['stdbool.h','Логический тип C17','bool — макрос для _Bool; true и false — константы 1 и 0.',
'#include <stdbool.h>\nbool found = false;', 'В C17 ненулевые значения преобразуются в true.'],
['stddef.h','Общие типы и макросы','size_t — размеры; ptrdiff_t — разность указателей; wchar_t; max_align_t; NULL — нулевой указатель; offsetof(type,member) — смещение поля.',
'#include <stddef.h>\nstruct Pair { int x; double y; };\nsize_t offset = offsetof(struct Pair, y);', 'Не предполагай, что размер структуры равен сумме размеров полей.'],
['time.h','Время и календарь','time, difftime — календарное время; clock — процессорное время; timespec_get — текущее время; localtime, gmtime, mktime, strftime — календарь; time_t, clock_t, struct tm, struct timespec, CLOCKS_PER_SEC.',
'#include <time.h>\nclock_t start = clock();\n/* измеряемый код */\ndouble seconds = (double)(clock()-start)/CLOCKS_PER_SEC;', 'clock измеряет процессорное время, не обязательно реальную задержку. Проверяй результаты time и localtime.'],
['errno.h','Коды ошибок библиотеки','errno — изменяемое выражение типа int; EDOM, ERANGE, EILSEQ — стандартные ошибки.',
'#include <errno.h>\n#include <stdlib.h>\nerrno = 0;\nchar *end;\nlong n = strtol("123", &end, 10);\nif (errno == ERANGE) { /* диапазон */ }', 'Читай errno только после признака ошибки, указанного документацией; успешные функции не обязаны его обнулять.'],
['assert.h','Проверка внутренних предположений','assert(condition) — макрос; static_assert (C11) — макрос проверочного утверждения на этапе трансляции.',
'#include <assert.h>\nassert(index < length);', 'NDEBUG отключает assert. Не помещай в assert необходимую для работы операцию.'],
['stdarg.h','Функции с переменным числом аргументов','va_list — состояние обхода аргументов; va_start, va_arg, va_copy, va_end — макросы.',
'#include <stdarg.h>\nint sum(int n, ...) {\n    va_list ap; va_start(ap, n);\n    int s = 0;\n    for(int i=0;i<n;i++) s += va_arg(ap,int);\n    va_end(ap); return s;\n}', 'Количество и типы должны быть известны из контракта, иначе va_arg может дать неопределённое поведение.'],
['locale.h','Локаль и региональные форматы','setlocale — установка категории локали; localeconv — текущие числовые/денежные соглашения; LC_ALL, LC_CTYPE, LC_NUMERIC, LC_TIME, LC_COLLATE, LC_MONETARY.',
'#include <locale.h>\nsetlocale(LC_ALL, "");', 'Локаль влияет в том числе на десятичный разделитель. Для задач с фиксированным форматом часто оставляют локаль C.'],
['wchar.h','Широкие строки и преобразование кодировок','wcslen, wcscmp, wcscpy, wcsstr, wcschr — широкие строки; wprintf, wscanf, fgetwc, fputwc, fgetws, fputws — ввод/вывод; mbrtowc, wcrtomb, mbsrtowcs, wcsrtombs — преобразования; wcstol, wcstod — числа; wmemcpy, wmemmove, wmemset.',
'#include <wchar.h>\nconst wchar_t *s = L"abc";\nsize_t length = wcslen(s);', 'wchar_t не гарантированно имеет ширину 32 бита; преобразования зависят от локали.'],
['wctype.h','Классы широких символов','iswalpha, iswdigit, iswalnum, iswspace, iswupper, iswlower, iswpunct, iswprint, iswctype; towupper, towlower; wctype, wctrans, towctrans.',
'#include <wctype.h>\nwint_t c = towupper(L\'a\');', 'Классификация зависит от текущей локали.'],
['uchar.h','Символы UTF-16/UTF-32 (C11)','char16_t, char32_t; mbrtoc16, c16rtomb, mbrtoc32, c32rtomb — преобразования многобайтовых символов.',
'#include <uchar.h>\nchar32_t c = U\'A\';', 'Учитывай состояния преобразования и ошибки; один видимый символ не всегда равен одной кодовой единице.'],
['complex.h','Комплексная арифметика (C99)','complex, I, CMPLX — комплексные значения; creal, cimag, cabs, carg, conj, cproj; csqrt, cpow, cexp, clog, csin, ccos, ctan и гиперболические варианты.',
'#include <complex.h>\ndouble complex z = 3.0 + 4.0 * I;\ndouble magnitude = cabs(z);', 'Поддержка комплексной арифметики в C11/C17 может быть необязательной для реализации.'],
['tgmath.h','Типообобщённые математические макросы (C99)','sqrt, pow, sin, cos, exp, log, fabs и другие макросы выбирают подходящую функцию в зависимости от типов аргументов.',
'#include <tgmath.h>\nfloat r = sqrt(9.0f);', 'Это обобщённые макросы, а не перегрузка функций языка C.'],
['fenv.h','Вещественная среда (C99)','feclearexcept, fetestexcept, feraiseexcept, fegetexceptflag, fesetexceptflag; fegetround, fesetround; fegetenv, fesetenv, feholdexcept, feupdateenv; FE_ALL_EXCEPT, FE_TONEAREST.',
'#include <fenv.h>\nfeclearexcept(FE_ALL_EXCEPT);', 'Поддержка конкретных исключений и режимов зависит от реализации; оптимизации могут требовать особых настроек.'],
['signal.h','Обработка сигналов','signal — установка обработчика; raise — посылка сигнала самому процессу; sig_atomic_t, SIGINT, SIGTERM, SIGABRT, SIGFPE, SIGILL, SIGSEGV.',
'#include <signal.h>\nvolatile sig_atomic_t stop = 0;\nvoid on_signal(int sig) { (void)sig; stop = 1; }', 'В асинхронном обработчике крайне ограничен набор допустимых действий; не вызывай printf или malloc. POSIX sigaction — отдельный интерфейс.'],
['setjmp.h','Нелокальный переход','jmp_buf — сохранённый контекст; setjmp — точка сохранения; longjmp — возврат к ней из другой функции.',
'#include <setjmp.h>\njmp_buf env;\nif (setjmp(env) == 0) { /* обычный путь */ }\nelse { /* обработка */ }', 'Не прыгай в завершившуюся функцию. Изменённые автоматические переменные без volatile могут стать неопределёнными после longjmp; освобождение ресурсов нужно организовать вручную.'],
['stdatomic.h','Атомарные операции (C11)','atomic_int, atomic_bool, atomic_flag; atomic_init, atomic_load, atomic_store, atomic_exchange, atomic_fetch_add/sub/or/xor/and, atomic_compare_exchange_strong/weak; atomic_flag_test_and_set, atomic_flag_clear, atomic_thread_fence; memory_order_*.',
'#include <stdatomic.h>\natomic_int counter = 0;\natomic_fetch_add(&counter, 1);', 'Атомарность отдельного счётчика не делает весь составной алгоритм потокобезопасным.'],
['threads.h','Стандартные потоки (C11)','thrd_create, thrd_join, thrd_detach, thrd_current, thrd_sleep, thrd_yield; mtx_init, mtx_lock, mtx_trylock, mtx_unlock, mtx_destroy; cnd_init, cnd_wait, cnd_signal, cnd_broadcast, cnd_destroy; tss_create/get/set/delete, call_once.',
'#include <threads.h>\nint work(void *arg) { (void)arg; return 0; }\nthrd_t t;\nif (thrd_create(&t,work,NULL)==thrd_success) thrd_join(t,NULL);', 'C11-потоки доступны не во всех реализациях; POSIX Threads имеет другой API.'],
['stdalign.h','Выравнивание (C11)','alignas — макрос _Alignas; alignof — макрос _Alignof.',
'#include <stdalign.h>\nalignas(16) unsigned char block[16];', 'Не запрашивай неподдерживаемое выравнивание. alignof сообщает требования типа.'],
['stdnoreturn.h','Функции без нормального возврата (C11)','noreturn — макрос _Noreturn.',
'#include <stdnoreturn.h>\n#include <stdlib.h>\nnoreturn void fail(void) { exit(EXIT_FAILURE); }', 'Используется в C17; не помечай так функцию, которая может нормально вернуться.'],
['iso646.h','Альтернативные записи операторов','and, or, not, bitand, bitor, xor, compl, not_eq, and_eq, or_eq, xor_eq — макросы.',
'#include <iso646.h>\nif (a > 0 and b > 0) { /* ... */ }', 'Обычные операторы &&, || и ! чаще встречаются в C-коде.']
];
const extraLibraries=[
['pthread.h','POSIX — многопоточное программирование','pthread_create, pthread_join, pthread_detach, pthread_self; pthread_mutex_init/lock/trylock/unlock/destroy; pthread_cond_init/wait/timedwait/signal/broadcast/destroy; pthread_rwlock_*; pthread_once.',
'#include <pthread.h>\nvoid *worker(void *p) { return p; }\npthread_t t;\nif (pthread_create(&t,NULL,worker,NULL)==0) pthread_join(t,NULL);','Не часть ISO C17. GCC/Linux: -pthread. Проверяй коды ошибок; cnd-предикат проверяй в цикле while.'],
['omp.h','OpenMP — параллельные вычисления','omp_get_thread_num, omp_get_num_threads, omp_get_max_threads, omp_set_num_threads, omp_get_wtime; директивы parallel, for, reduction, critical, atomic, barrier.',
'#include <omp.h>\nint sum = 0;\n#pragma omp parallel for reduction(+:sum)\nfor(int i=0;i<100;i++) sum += i;', 'OpenMP — отдельный стандарт. GCC: -fopenmp.'],
['dlfcn.h','POSIX — динамические библиотеки','dlopen, dlsym, dlerror, dlclose; RTLD_NOW, RTLD_LAZY.',
'#include <dlfcn.h>\nvoid *h = dlopen("./libdemo.so", RTLD_NOW);\nif (h) { /* dlsym ... */ dlclose(h); }', 'POSIX, не ISO C. На некоторых Linux требуется -ldl.'],
['unistd.h','POSIX — операции ОС','read, write, close, lseek, pipe, fork, exec*, getpid, access, unlink, sleep.',
'#include <unistd.h>\nconst char s[] = "Hi\\n";\nwrite(STDOUT_FILENO,s,sizeof s-1);', 'Работает не во всех системах; файловые дескрипторы отличаются от FILE*.']
];
function libraryPage(selected){
 const all=[...cLibraries,...extraLibraries];
 const links=items=>items.map(([h,p])=>'<a class="topic" href="#libraries/'+encodeURIComponent(h)+'"><div class="grow"><strong>&lt;'+esc(h)+'&gt;</strong><span class="meta">'+esc(p)+'</span></div></a>').join('');
 const lib=all.find(x=>x[0]===selected);
 const sources='<p class="meta">Источники: <a href="https://metanit.com/c/tutorial/" target="_blank" rel="noopener noreferrer">Metanit — руководство C</a> · <a href="https://en.cppreference.com/c/header" target="_blank" rel="noopener noreferrer">справочник заголовков ISO C</a> · <a href="https://pubs.opengroup.org/onlinepubs/9799919799/" target="_blank" rel="noopener noreferrer">POSIX</a> · <a href="https://www.openmp.org/specifications/" target="_blank" rel="noopener noreferrer">OpenMP</a></p>';
 if(lib)return '<article class="article"><a class="quiet" href="#libraries">‹ Все библиотеки</a><h1>&lt;'+esc(lib[0])+'&gt;</h1><h2>Назначение</h2><p>'+esc(lib[1])+'</p><h2>Подключение</h2><pre><code>'+esc('#include <'+lib[0]+'>')+'</code></pre><h2>Функции, типы и макросы</h2><p>'+esc(lib[2])+'</p><h2>Пример (фрагмент C)</h2><pre><code>'+esc(lib[3])+'</code></pre><div class="note"><strong>Важно.</strong> '+esc(lib[4])+'</div>'+sources+'</article>';
 return '<h1>Библиотеки C</h1><article class="article"><p>Заголовок подключают через <code>#include &lt;имя.h&gt;</code>: он предоставляет объявления функций, типы и макросы. Реализация функций находится в библиотеке, которую при необходимости связывает компоновщик. В C это не импорт в смысле Python. Ниже — стандартные заголовки C17 и отдельно распространённые расширения.</p><h2>Стандартная библиотека C17</h2><div class="list">'+links(cLibraries)+'</div><h2>Дополнительные библиотеки (POSIX, OpenMP)</h2><div class="list">'+links(extraLibraries)+'</div>'+sources+'</article>';
}
