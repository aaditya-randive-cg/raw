# #1. Print numbers from n to 1 using recursion.
# def answer(n):
#     if n==0:
#         return 

#     print(n)
#     answer(n-1)
# answer(4)

# #2 – Print numbers from 1 to n using recursion
# def answer(n):
#     if n==0:
#         return 

#     answer(n-1)
#     print(n)

# answer(4)

# #3 – Print Hello 5 times using recursion
# def answer(n):
#     if n==0:
#         return 

#     print("hello")
#     answer(n-1)
# answer(4)

# #4 – Calculate the sum from 1 to n
# def answer(n):
#     if n==0:
#         return 0

#     return n + answer(n-1)
# print(answer(4))

# #5 – Calculate the product from 1 to n (Factorial)
# def answer(n):
#     if n==0:
#         return 1

#     return n * answer(n-1)
# print(answer(4))

# #6 – Sum of digits using recursion
# def answer(n):
#     if n < 10:
#         return n

#     return n % 10 + answer(n//10)
# print(answer(14))

# #7 – Count the number of digits
# def answer(n):
#     if n<10:
#         return 1

#     return 1  + answer(n//10)
# print(answer(14))

# #8 – Reverse a number using recursion
# cout=0
# def answer(n):
#     global cout
#     if n<10:
#         return n

#     cout=str(answer(n%10))+str(answer(n//10))
#     return cout
# print(answer(14))

# 9 Palindrome Number Using Recursion 
# cout=0
# def answer(a):
#     global cout
#     z=a
#     if a<10:
#         return str(a)
    
#     cout=str(answer(a%10))+str(answer(a//10))
#     return cout
# print(answer(12))

s=[10, 20, 30, 40, 50]
cout=0
for i in s:
    print(i)
for i in range(len(s)):
    if i%2==0:
        print(s[i])
for i in range(len(s)):
    cout=cout+s[i]
print(cout)