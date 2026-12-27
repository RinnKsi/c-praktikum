// Оригинальный справочник C17: форматы, сигнатуры, аргументы и примеры.
const handbook = [
 ['basics','1. Основы и типы',[
 ['Объявление и размер','int x = 10; const int n = 5; sizeof x','Тип — допустимые значения и операции; sizeof возвращает размер в байтах типа size_t.','printf("%zu", sizeof x);'],
 ['Преобразования','(double)x; (int)y','Приведение до вычисления меняет тип операции; вещественное значение при переводе в целое отбрасывает дробь, если результат представим.','double q = (double)5 / 2;'],
 ['Арифметика и логика','+ - * / %; ++ --; == != < <= > >=; && || !','Операнды должны иметь подходящие типы. Целое деление отбрасывает дробь; && и || вычисляют правую часть при необходимости.','if (n != 0 && x / n > 1) { /* ... */ }'],
 ['Побитовые маски','& | ^ ~ << >>','Используй unsigned; сдвиг — на неотрицательное число меньшего размера типа в битах.','unsigned mask = 1u << 3; flags |= mask;'],
 ['Условие и выбор','if (condition) { ... } else { ... }; switch (x) { case 1: ...; break; default: ...; }','Условие истинно, если результат ненулевой. switch работает с целочисленным выражением; break предотвращает проваливание к следующей ветви.','int max = a > b ? a : b;']
 ]],
 ['io','1.4. Ввод, вывод и форматы',[
 ['printf · <stdio.h>','int printf(const char *format, ...);','format — строка формата; далее значения соответствующих типов. Возвращает число символов или отрицательное при ошибке.','printf("%d %.2f\\n", 7, 3.14);'],
 ['scanf · <stdio.h>','int scanf(const char *format, ...);','После формата — адреса переменных. Возвращает число присвоений или EOF при ошибке ввода до первого преобразования.','int x; double y; if (scanf("%d %lf", &x, &y) == 2) { /* ... */ }'],
 ['Таблица спецификаторов','printf: %d int, %u unsigned, %ld long, %lld long long, %zu size_t, %f double, %Lf long double, %c int, %s char*, %p void*','scanf: %d int*, %u unsigned*, %ld long*, %lld long long*, %zu size_t*, %f float*, %lf double*, %Lf long double*, %c char*, %s char*. Для строк укажи ограничение ширины.','char buf[20]; scanf("%19s", buf);'],
 ['fgets / getchar / putchar · <stdio.h>','char *fgets(char *s, int n, FILE *stream); int getchar(void); int putchar(int c);','s — буфер, n — его ёмкость, stream — поток. fgets возвращает s или NULL; getchar возвращает int или EOF; putchar — символ либо EOF.','char s[80]; if (fgets(s, sizeof s, stdin)) printf("%s", s);'],
 ['strtol · <stdlib.h>','long strtol(const char *nptr, char **endptr, int base);','nptr — текст, endptr — адрес указателя на остаток, base — основание 0 или 2–36. Проверяй errno, диапазон и отсутствие лишних символов.','char *end; long value = strtol("123", &end, 10);']
 ]],
 ['loops','2. Циклы, массивы и указатели',[
 ['Циклы','for (init; condition; step) { ... } / while (condition) { ... } / do { ... } while (condition);','for и while проверяют условие до тела; do — после. break завершает ближайший цикл, continue переходит к следующей итерации.','for (size_t i = 0; i < n; ++i) sum += a[i];'],
 ['Массивы','int a[3] = {1,2,3}; int m[2][3];','Индекс 0..n-1, элементы непрерывны. sizeof a / sizeof a[0] — длина настоящего массива, не указателя.','int x = a[1];'],
 ['Указатели','int *p = &x; *p = 5; const int *q = &x;','& получает адрес, * разыменовывает, p+i перемещается на i элементов. NULL не разыменовывается.','int x = 1; int *p = &x; *p += 2;'],
 ['qsort · <stdlib.h>','void qsort(void *base, size_t nmemb, size_t size, int (*compar)(const void *, const void *));','base — массив, nmemb — число элементов, size — размер элемента, compar — сравнение со знаком результата.','qsort(a, n, sizeof *a, cmp);'],
 ['bsearch · <stdlib.h>','void *bsearch(const void *key, const void *base, size_t nmemb, size_t size, int (*compar)(const void *, const void *));','key — адрес ключа, base — уже отсортированный массив, далее количество, размер и компаратор; возвращает адрес совпадения или NULL.','int *found = bsearch(&x, a, n, sizeof *a, cmp);']
 ]],
 ['strings','3. Строки и память байтов',[
 ['strlen · <string.h>','size_t strlen(const char *s);','s — корректно завершённая строка. Возвращает длину без нулевого байта.','size_t len = strlen("abc");'],
 ['strcmp / strncmp · <string.h>','int strcmp(const char *s1, const char *s2); int strncmp(const char *s1, const char *s2, size_t n);','s1, s2 — строки, n — максимум сравниваемых символов; результат отрицательный, 0 или положительный.','if (strcmp(s, "yes") == 0) { /* ... */ }'],
 ['strcpy / strcat · <string.h>','char *strcpy(char *dest, const char *src); char *strcat(char *dest, const char *src);','dest — буфер достаточной ёмкости, src — строка; возвращают dest. strcat требует место для обеих строк и терминатора.','if (strlen(src) < sizeof dest) strcpy(dest, src);'],
 ['strchr / strstr · <string.h>','char *strchr(const char *s, int c); char *strstr(const char *haystack, const char *needle);','Ищут символ или первую подстроку; результат — адрес совпадения или NULL. Не изменяй литерал через возвращённый адрес.','const char *p = strstr("hello", "ll");'],
 ['snprintf / sscanf · <stdio.h>','int snprintf(char *s, size_t n, const char *format, ...); int sscanf(const char *s, const char *format, ...);','snprintf принимает буфер и ёмкость, возвращает длину требуемого вывода. sscanf читает из строки в переданные адреса, возвращает число присвоений.','char buf[32]; snprintf(buf, sizeof buf, "%d", x);'],
 ['memcpy / memmove / memset · <string.h>','void *memcpy(void *dest, const void *src, size_t n); void *memmove(void *dest, const void *src, size_t n); void *memset(void *s, int c, size_t n);','n — число байтов, не элементов. memmove допускает перекрытие, memcpy — нет; memset заполняет байтами.','memmove(a + 1, a, 3 * sizeof *a);']
 ]],
 ['func','4. Функции и рекурсия',[
 ['Прототип и вызов','int sum(int a, int b); int result = sum(2, 3);','a,b — формальные параметры; 2,3 — фактические аргументы. Возвращаемый тип int. void f(void) не принимает аргументы и не возвращает значение.','int sum(int a, int b) { return a + b; }'],
 ['Передача адреса','void swap(int *a, int *b);','a,b — адреса двух int. Вызов swap(&x,&y) позволяет менять исходные объекты. Все аргументы в C передаются по значению.','void swap(int *a,int *b) { int tmp=*a; *a=*b; *b=tmp; }'],
 ['Массив в функции','int sum(const int *a, size_t n);','a — указатель на первый элемент, n — количество элементов; длина массива не передаётся автоматически.','sum(values, sizeof values / sizeof values[0]);'],
 ['Указатель на функцию','int (*op)(int, int) = sum;','op принимает два int и возвращает int. Вызов op(2,3) эквивалентен вызову выбранной функции.','int result = op(2, 3);'],
 ['Рекурсия','if (base_case) return ...; return f(smaller);','Базовый случай завершает вызовы; каждый вызов уменьшает задачу. Следи за глубиной стека и диапазоном результата.','unsigned fact(unsigned n) { return n <= 1 ? 1 : n * fact(n-1); }'],
 ['Математические функции · <math.h>','double sqrt(double x); double pow(double x, double y); double fabs(double x); double cbrt(double x);','x — число или основание, y — степень. sqrt для x >= 0; cbrt — кубический корень; fabs — модуль. На Linux GCC часто нужен -lm.','double d = sqrt(25.0);']
 ]],
 ['files','5. Файлы',[
 ['fopen / fclose · <stdio.h>','FILE *fopen(const char *filename,const char *mode); int fclose(FILE *stream);','filename — путь, mode — r/w/a, + для обновления, b для бинарного режима. Возвращает FILE* или NULL; fclose 0 или EOF.','FILE *f = fopen("data.txt","r"); if (!f) return 1;'],
 ['fprintf / fscanf','int fprintf(FILE *stream,const char *format,...); int fscanf(FILE *stream,const char *format,...);','stream — открытый файл; формат и аргументы как у printf/scanf. Проверяй результат каждого чтения.','while (fscanf(f,"%d",&x)==1) sum += x;'],
 ['fread / fwrite','size_t fread(void *ptr,size_t size,size_t nmemb,FILE *stream); size_t fwrite(const void *ptr,size_t size,size_t nmemb,FILE *stream);','ptr — буфер, size — размер элемента, nmemb — количество, stream — файл. Возвращают число обработанных элементов.','size_t nread = fread(a, sizeof *a, n, f);'],
 ['fseek / ftell','int fseek(FILE *stream,long offset,int origin); long ftell(FILE *stream);','offset — смещение, origin — SEEK_SET/SEEK_CUR/SEEK_END. fseek 0 при успехе, ftell -1L при ошибке.','if (fseek(f,0,SEEK_END)==0) pos=ftell(f);'],
 ['feof / ferror / fflush','int feof(FILE *stream); int ferror(FILE *stream); int fflush(FILE *stream);','feof показывает уже обнаруженный конец; ferror — ошибку потока; fflush выталкивает буфер вывода и возвращает 0 либо EOF.','if (ferror(f)) perror("read");']
 ]],
 ['struct','6.1. Структуры и типы',[
 ['struct / union / enum','struct Point { int x,y; }; union Value { int i; float f; }; enum State { READY, DONE };','struct хранит поля вместе, union — перекрывающиеся поля, enum — именованные целочисленные значения.','struct Point p = {1, 2}; struct Point *q = &p; q->x = 3;'],
 ['typedef и фиксированные типы','typedef struct { int x,y; } Point; uint32_t','typedef — дополнительное имя типа, uint32_t определяется в stdint.h, если поддерживается реализацией.','Point p = {0, 0};']
 ]],
 ['memory','6.2–6.3. Память, препроцессор, модули',[
 ['malloc / calloc · <stdlib.h>','void *malloc(size_t size); void *calloc(size_t nmemb,size_t size);','size — число байтов; calloc — число элементов и размер каждого, обнуляет байты. Возвращают адрес или NULL.','int *a = malloc(n * sizeof *a); if (!a) return 1;'],
 ['realloc / free · <stdlib.h>','void *realloc(void *ptr,size_t size); void free(void *ptr);','ptr — исходный выделенный блок или NULL. Для ненулевого size при неудаче старый блок сохраняется. free освобождает память; free(NULL) безопасно.','int *tmp = realloc(a, new_n * sizeof *a); if (tmp) a = tmp;'],
 ['Препроцессор и assert',' #include <...>  #define SIZE 100  #ifndef ...  #endif  assert(expr);','Препроцессор до компиляции; assert из assert.h проверяет внутреннее предположение и может быть отключён NDEBUG.','assert(n <= SIZE);'],
 ['Связывание и сборка','extern int x; static int helper(void); gcc -c main.c; gcc main.o util.o -o app','extern объявляет объект, static на уровне файла даёт внутреннее связывание. Компиляция создаёт объектные файлы, линкер объединяет.','/* util.h */ int add(int, int);']
 ]],
 ['threads','7.1. POSIX threads и атомарность',[
 ['pthread_create · <pthread.h>','int pthread_create(pthread_t *thread,const pthread_attr_t *attr,void *(*start_routine)(void *),void *arg);','thread — адрес идентификатора, attr — настройки или NULL, start_routine — функция потока, arg — передаваемый адрес. 0 при успехе, иначе код ошибки.','pthread_t t; pthread_create(&t,NULL,worker,&data);'],
 ['pthread_join','int pthread_join(pthread_t thread,void **retval);','thread — идентификатор, retval — адрес указателя для результата или NULL. Ждёт завершения; возвращает код ошибки.','pthread_join(t,NULL);'],
 ['Мьютексы','int pthread_mutex_init(pthread_mutex_t *mutex,const pthread_mutexattr_t *attr); int pthread_mutex_lock(pthread_mutex_t *mutex); int pthread_mutex_unlock(pthread_mutex_t *mutex); int pthread_mutex_destroy(pthread_mutex_t *mutex);','mutex — адрес мьютекса; attr — настройки или NULL. Блокируй перед доступом к общему объекту, разблокируй после.','pthread_mutex_lock(&mx); total += local; pthread_mutex_unlock(&mx);'],
 ['Условные переменные','int pthread_cond_wait(pthread_cond_t *cond,pthread_mutex_t *mutex); int pthread_cond_signal(pthread_cond_t *cond); int pthread_cond_broadcast(pthread_cond_t *cond);','cond — адрес условной переменной, mutex — уже захваченный мьютекс. wait освобождает его на время ожидания и захватывает обратно. Предикат проверяй while.','while (!ready) pthread_cond_wait(&cv,&mx);'],
 ['Атомарные операции · <stdatomic.h>','atomic_int x; atomic_fetch_add(&x, delta); atomic_load(&x); atomic_store(&x,value); atomic_fetch_xor(&x,mask);','Адрес атомарного объекта; delta — приращение, mask — XOR. fetch-операции возвращают старое значение. Атомарность отдельной операции не гарантирует корректность составного алгоритма.','atomic_int count = 0; atomic_fetch_add(&count,1);']
 ]],
 ['omp','7.2. OpenMP',[
 ['Параллельный регион',' #pragma omp parallel num_threads(n)','n — запрошенное число потоков. omp_get_thread_num(void) — номер текущего; omp_get_num_threads(void) — размер команды.','/* gcc -fopenmp */\n#pragma omp parallel\n{ printf("%d\\n",omp_get_thread_num()); }'],
 ['Цикл и редукция',' #pragma omp parallel for reduction(+:sum) schedule(static)','reduction — оператор и переменная; schedule — способ распределения итераций. private/shared — свойства доступа.','\n#pragma omp parallel for reduction(+:sum)\nfor (int i=0;i<n;++i) sum+=a[i];'],
 ['Синхронизация',' #pragma omp critical / #pragma omp atomic / #pragma omp barrier','critical защищает блок, atomic — допустимую операцию над общим объектом, barrier ждёт всю команду.','\n#pragma omp atomic\ncount++;']
 ]],
 ['advanced','7.3–8.3. GPU, ИИ, библиотеки, сборка',[
 ['CUDA и OpenCL','blockIdx.x * blockDim.x + threadIdx.x; get_global_id(0)','Индекс рабочего элемента; проверь i < n. CUDA/OpenCL — отдельные окружения, обычный GCC C17 их не исполняет.','if (i < n) out[i] = a[i] + b[i];'],
 ['Линейная регрессия и k-means','ŷ = β₀ + β₁x; MSE = Σ(y−ŷ)²/n','Регрессия прогнозирует число; k-means группирует точки. Проверяй качество на независимых данных.','/* раздели вычисление сумм между потоками */'],
 ['Библиотеки и динамическая загрузка','ar rcs libutil.a util.o; gcc -shared -fPIC util.c -o libutil.so; dlopen(path,flags); dlsym(handle,name); dlclose(handle);','Статическая библиотека при линковке, динамическая при загрузке. POSIX dlopen: путь и режим, dlsym: дескриптор и имя, проверяй ошибки.','gcc main.c -L. -lutil -o app'],
 ['CMake и стиль','cmake -S . -B build; cmake --build build; ctest --test-dir build','-S исходники, -B каталог сборки. add_executable(name sources), target_link_libraries(target PRIVATE lib). Используй предупреждения -Wall -Wextra -Wpedantic.','add_executable(app main.c util.c)']
 ]]
];
handbook.push(['recipes','Практические приёмы C (Metanit и справочник C17)',[
['Безопасный разбор целых','long strtol(const char *s, char **end, int base);','Сначала errno=0; проверь end==s, *end, errno==ERANGE и диапазон целевого типа. Заголовки stdlib.h, errno.h, limits.h.','char *end; errno=0; long n=strtol(s,&end,10);\nif(end==s || *end || errno==ERANGE || n<INT_MIN || n>INT_MAX) { /* ошибка */ }'],
['Указатель на функцию','int (*cmp)(const void *, const void *);','Объявление содержит тип результата и параметры. qsort получает указатель на функцию сравнения; возвращай отрицательное, нулевое или положительное значение без вычитания с переполнением.','int cmp(const void *p,const void *q) {\n int a=*(const int*)p,b=*(const int*)q;\n return (a>b)-(a<b);\n}'],
['Структура с динамическим массивом','struct Vec { size_t len, cap; int *data; };','Храни количество элементов отдельно от вместимости. При расширении проверь SIZE_MAX / sizeof *data, вызови realloc во временный указатель, обнови поля только при успехе.','int *tmp = realloc(v.data, newcap * sizeof *v.data);\nif(tmp) { v.data=tmp; v.cap=newcap; }'],
['Двумерный массив в одном блоке','int *a = malloc(rows * cols * sizeof *a);','После проверки произведений и выделения используй a[i*cols+j]. Адреса строк не требуется выделять отдельно. Освободи одним free(a).','a[i * cols + j] = 7;'],
['Гибкий массив в структуре','struct Packet { size_t n; unsigned char bytes[]; };','Последний член может быть гибким массивом. Выдели sizeof(struct Packet)+n после проверки переполнения; длина хранится отдельно.','struct Packet *p=malloc(sizeof *p+n);'],
['Обработка ошибок функции','int read_value(FILE *in, int *out);','Результат функции отделён от кода статуса. Не путай EOF, отсутствие совпадения формата и успешное присваивание.','if (fscanf(in,"%d",out)==1) return 0;\nreturn -1;'],
['Перенаправление стандартных потоков','./app < input.txt > output.txt','Командная оболочка перенаправляет stdin/stdout; это не часть исходного текста. Для явной работы с файлами применяй fopen/fclose.','if (freopen("input.txt","r",stdin)==NULL) return 1;'],
['Составные литералы и designated initializers','(struct Point){.x=1,.y=2}','C99 позволяет создать объект составным литералом и указать нужное поле по имени. Область жизни определяется местом создания.','struct Point p = {.y=2,.x=1};'],
['Многофайловый проект','gcc -std=c17 -Wall -Wextra main.c util.c -o app','Заголовок содержит объявления общего интерфейса (include guard). Определения функций — в .c. Компоновщик разрешает обращения между единицами трансляции.','// util.h\n#ifndef UTIL_H\n#define UTIL_H\nint add(int a,int b);\n#endif'],
['Разбор строк по разделителю','strchr, strcspn, strtok','strtok изменяет исходный массив и пропускает пустые поля. Для формата с пустыми полями обходи строку самостоятельно через strchr.','char *sep = strchr(line, \'#\');\nif (sep) { *sep=0; char *second=sep+1; }']
]]);
function handbookPage(section) {
 const selected=handbook.find(x=>x[0]===section);
 const menu='<nav class="handbook-nav"><a class="hb-link" href="#libraries">Библиотеки C — заголовки и функции</a><a class="hb-link '+(!selected?'active':'')+'" href="#reference">Оглавление</a>'+handbook.map(([id,title])=>'<a class="hb-link '+(section===id?'active':'')+'" href="#reference/'+id+'">'+esc(title)+'</a>').join('')+'</nav>';
 if(!selected)return '<h1>Справочник C</h1><p>Конструкции языка и функции стандартной библиотеки: синтаксис, параметры, результат и пример вызова.</p><div class="handbook-layout">'+menu+'<div class="handbook-content"><h2>Оглавление</h2><p class="meta">Источники: <a href="https://metanit.com/c/tutorial/" target="_blank" rel="noopener noreferrer">Metanit</a> · <a href="https://en.cppreference.com/c/header" target="_blank" rel="noopener noreferrer">cppreference C</a></p><p><a class="btn" href="#libraries">Открыть справочник библиотек</a></p>'+handbook.map(([id,title,entries])=>'<section class="hb-toc"><h3><a href="#reference/'+id+'">'+esc(title)+'</a></h3><ul>'+entries.map((e,i)=>'<li><a href="#reference/'+id+'/'+i+'">'+esc(e[0])+'</a></li>').join('')+'</ul></section>').join('')+'</div></div>';
 return '<h1>Справочник C</h1><div class="handbook-layout">'+menu+'<article class="handbook-content"><h2>'+esc(selected[1])+'</h2>'+selected[2].map(([title,signature,args,example],i)=>'<section class="hb-entry" id="hb-'+i+'"><h3>'+esc(title)+'</h3><span class="meta">Синтаксис / сигнатура</span><pre><code>'+esc(signature)+'</code></pre><h4>Аргументы и поведение</h4><p>'+esc(args)+'</p><h4>Пример</h4><pre><code>'+esc(example)+'</code></pre></section>').join('')+'<a class="btn" href="#reference">К оглавлению</a></article></div>';
}

