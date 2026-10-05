/**
 * Custom `Buffer` for dynamically requesting more size for a number.
 * 
 * Automatically 'munches bits' when bits are provided in the `set` method.
 */
export default class BitMuncher {
    buf: Buffer;
    size: number;
    sign: boolean;
    constructor(size: number, signed: boolean) {
        this.buf = this.alloc(size);
        this.size = size;
        this.sign = signed;
    }
    alloc(size: number) {
        this.size = size;
        return Buffer.alloc(this.size);
    }
    reserve(size: number) {
        //
    }
    get() {
        return 1 <= this.size && this.size <= 6 ?
            (this.sign ? this.buf.readIntLE(0, this.size) : this.buf.readUIntLE(0, this.size)) :
            this.size == 8 ?
            (this.sign ? this.buf.readBigInt64LE() : this.buf.readBigUInt64LE()) :
            this.buf.readDoubleLE();
    }
    set(value: number) {
        ((this.size == 1 ?
            (this.sign ? this.buf.writeInt8 : this.buf.writeUInt8) :
            this.size == 2 ?
            (this.sign ? this.buf.writeInt16LE : this.buf.writeUInt16LE) :
            this.size == 4 ?
            (this.sign ? this.buf.writeInt32LE : this.buf.writeUInt32LE) :
            this.size == 8 ?
            (this.sign ? this.buf.writeBigInt64LE : this.buf.writeBigUInt64LE) :
            this.buf.writeDoubleLE
        ) as (v: number) => any)(value);
    }
}