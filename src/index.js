import {decodeRlp,encodeRlp,keccak256,getBytes,hexlify} from 'ethers';
const hex=v=>typeof v==='string'&&/^0x(?:[0-9a-f]{2})*$/i.test(v);
const nibbles=v=>Array.from(getBytes(v)).flatMap(b=>[b>>4,b&15]);
function path(v){const a=nibbles(v);if(a.length<2||a[0]>3||(!(a[0]&1)&&a[1]!==0))throw Error('Invalid compact path');return {leaf:!!(a[0]&2),parts:a.slice(a[0]&1?1:2)}}
export function verifyInclusion({root,key,proof,value}){
 try{
 if(!hex(root)||root.length!==66||!hex(key)||key.length!==66||!hex(value)||!Array.isArray(proof)||proof.length<1||proof.length>128) return false;
 const nodes=new Map();let total=0;
 for(const p of proof){if(!hex(p))return false;total+=(p.length-2)/2;if(total>1_048_576)return false;nodes.set(keccak256(p),p)}
 const target=nibbles(key);let cursor=0,ref=root.toLowerCase();
 for(let steps=0;steps<128;steps++){
 let node;
 if(Array.isArray(ref)){if(getBytes(encodeRlp(ref)).length>=32)return false;node=ref}
 else {if(!hex(ref)||ref.length!==66)return false;const encoded=nodes.get(ref.toLowerCase());if(!encoded)return false;if(steps>0&&getBytes(encoded).length<32)return false;node=decodeRlp(encoded);if(encodeRlp(node).toLowerCase()!==encoded.toLowerCase())return false}
 if(!Array.isArray(node))return false;
 if(node.length===17){if(cursor===target.length)return typeof node[16]==='string'&&node[16].toLowerCase()===value.toLowerCase()&&value!=='0x';ref=node[target[cursor++]];continue}
 if(node.length!==2||!hex(node[0]))return false;
 const p=path(node[0]);if(!p.parts.every((x,i)=>target[cursor+i]===x))return false;cursor+=p.parts.length;
 if(p.leaf)return cursor===target.length&&typeof node[1]==='string'&&node[1].toLowerCase()===value.toLowerCase()&&value!=='0x';
 if(!p.parts.length)return false;ref=node[1];
 }return false;
 }catch{return false}
}
export const accountKey=address=>{if(!hex(address)||address.length!==42)throw Error('Invalid address');return keccak256(address)};
export const storageKey=slot=>{if(!hex(slot)||slot.length!==66)throw Error('Expected 32-byte slot');return keccak256(slot)};
