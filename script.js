class HashMap{

    constructor(capacity, loadFactor){
        this.capacity = capacity;
        this.loadFactor = loadFactor;
        this.buckets = Array.from({length: this.capacity},()=>[]);
    }

    hash(key) {
        let hash = 0;
        let primeNumber = 31;
        for(let i = 0; i<key.length; i++){
            hash = hash * primeNumber + key.charCodeAt(i);
        }
        return hash % this.capacity;
    } 

    set(key, value){
        if(this.length()/this.capacity > this.loadFactor){
            let oldBuckets = this.buckets;
            this.capacity *= 2;
            this.buckets = Array.from({length: this.capacity},()=>[]);

            for(let bucket of oldBuckets){
                for(let element of bucket){
                    const index = this.hash(element.key);
                    this.buckets[index].push({ key: element.key, value: element.value });
                }
            }
        }
        const index = this.hash(key);
        const bucket = this.buckets[index];
        let itemExists = false;
        if(bucket.length === 0){
            bucket.push({key:key,value:value});
        } else{
            for(let element of bucket){
                if(element.key === key){
                    element.value = value;
                    itemExists = true;
                }
            }
            if(!itemExists){
                bucket.push({key:key,value:value});
            }
        }
    }

    get(key){
        let broken = false;
        let keyValue = null;
        for(let bucket of this.buckets){
            if(broken){
                break;
            }
            else{
                if(bucket.length === 0){
                    continue;
                }
                else{
                    for(let element of bucket){
                        if(element.key === key){
                            keyValue = element.value;
                            broken = true;
                            break;
                        }
                    }
                }
            }
        }
        return keyValue;
    }

    has(key){
        let broken = false;
        let hasValue = false;
        for(let bucket of this.buckets){
            if(broken){
                break;
            }
            else{
                if(bucket.length === 0){
                    continue;
                }
                else{
                    for(let element of bucket){
                        if(element.key === key){
                            hasValue = true;
                            broken = true;
                            break;
                        }
                    }
                }
            }
        }
        return hasValue;
    }

    remove(key){
        let broken = false;
        let removed = false;
        for(let bucket of this.buckets){
            if(broken){
                break;
            }
            else{
                if(bucket.length === 0){
                    continue;
                }
                else{
                    for( let i = 0; i < bucket.length; i++ ){
                        if(bucket[i].key === key){
                            bucket.splice(i,1)
                            removed = true;
                            broken = true;
                            break;
                        }
                    }
                }
            }
        }
        return removed;
    }

    length(){
        let length = 0;
        for(let bucket of this.buckets){
            if(bucket.length === 0){
                continue;
            }
            else{
                length += bucket.length;
            }
        }
        return length;
    }

    clear(){
        for(let i = 0; i<this.buckets.length; i++){
            this.buckets[i] = []
        }
    }

    keys(){
        let arr = [];
        for(let bucket of this.buckets){
            if(bucket.length === 0){
                continue;
            }
            else{
                for(let element of bucket){
                   arr.push(element.key)
                }
            }
        }
        return arr;
    }

    values(){
        let arr = [];
        for(let bucket of this.buckets){
            if(bucket.length === 0){
                continue;
            }
            else{
                for(let element of bucket){
                   arr.push(element.value)
                }
            }
        }
        return arr;
    }

    entries(){
        let pair = []
        let arr = [];
        for(let bucket of this.buckets){
            if(bucket.length === 0){
                continue;
            }
            else{
                for(let element of bucket){
                   pair.push(element.key);
                   pair.push(element.value)
                   arr.push(pair)
                   pair = [];
                }
            }
        }
        return arr;
    }

}



// TEST ZONE

const test = new HashMap(8,0.75);
 test.set('apple', 'red')
 test.set('banana', 'yellow')
 test.set('carrot', 'orange')
 test.set('dog', 'brown')
 test.set('elephant', 'gray')
 test.set('frog', 'green')
 test.set('grape', 'purple')
 test.set('hat', 'black')
 test.set('ice cream', 'white')
 test.set('jacket', 'blue')
 test.set('kite', 'pink')
 test.set('lion', 'golden')

console.log(test.get('hat')) // black

console.log(test.has('hat')) // true

console.log(test.remove('hat')) // true

console.log(test.length()) // 11

//test.clear() // emptied

console.log(test.keys()) // 11 keys array

console.log(test.values()) // 11 values array

console.log(test.entries()) // all pairs array

console.log(test);