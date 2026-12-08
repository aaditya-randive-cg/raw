# def make_counter():
#     count = 0

#     def increment():
#         nonlocal count
#         count += 1
#         return count

#     return increment

# counter = make_counter()

# print(counter())
# print(counter())
# print(counter())


# count=0
# def increment():
#     global count
#     count +=1
#     return count
# print(increment())

# # print("hello world ")   3po
# number=1
# square=lambda number : number-number
# print(square(5))

# answer=lambda s: "a" if s>75 else "b" if s>80 else "fail"
# print(answer(34))

# answer=lambda s:"odd" if s%2==0 else "even"
# print(answer(1))

# import math as m
# print(m.sqrt(100))
# print(m.ceil(1.4))

# import datetime 
# a=datetime.date.today()
# print(a)

# import calendar
# year = int(input("Enter a year: "))
# if calendar.isleap(year):
#     print(f"{year} is a leap year.")
# else:
#     print(f"{year} is not a leap year.")

# marks=[1,4,97,93]
# print(marks.append(78))
# print(marks)
# marks.insert(1,2)
# print(marks)
# marks.remove(2)
# print(marks)
# marks.extend([1,2])
# print(marks)
# marks.pop(0)
# print(marks)
# print(marks.index(1))
# print(marks.count(1))
# marks.reverse()
# marks.sort()
# print(marks)

# import copy 
# number=[30,20,[10,30],40]
# newlist=copy.deepcopy(number)
# number[1]=70
# number[2][0]=50
# print(newlist)
# print(number)

# matrix=[[1,2,3],
#         [4,5,6],
#         [7,8,9]]

# for i in range(len(matrix)):
#     cout=0
#     for j in range(len(matrix[i])):
#         cout=cout+matrix[i][j]
#     print(cout)

# row=int(input("enter rows"))
# col=int(input("enter column"))
# matrix=[]
# for i in range(row):
#     lst=[]
#     for j in range(col):
#         element=int(input(f"enter element {i,j}"))
#         lst.append(element)
#     matrix.append(lst)

# for i in range(row):
#         print(matrix[i])


# row=int(input("enter rows"))
# col=int(input("enter column"))
# matrix=[]
# for i in range(row):
#     lst=[]
#     for j in range(col):
#         element=int(input(f"enter element {i,j}"))
#         lst.append(element)
#     matrix.append(lst)

# for i in range(row):
#         for j in range(col):
#             print(matrix[i][j],end=" ")
#         print()      

a={10,20,30,40}
a.pop()
# a.remove(10)
# a.clear()
# print(a)
# a.discard(20)
# print(a)
# a.add(10)
# a.update([20])
# a.pop()
# print(a)

# students={"a":"za","z":"a"}
# for a in students:
#     print(a)

person={"name":"arun","age":19,1:"hi"}
# print(person)
# print(person.get("greet","custom"))
# print(person.get("name","custom"))
# person.update({"age":1})
# print(person)
person.update({"course":["python",{"marks":92}]})
print(person["course"][1]["marks"])
print(person.pop("course","missing keyy"))
print(person.popitem())
print(person)
for keys in person:
    print(keys)

for values in person.values():
    print(values)

for keys,values in person.items():
    print(keys,values)