class PricingService {
  static calculatePrice({
    basePrice,
    metal,
    diamond,
    makingCharges,
    taxPercentage,
    exchangeDiscount = null,
  }) {
    try {
      if (!basePrice || !metal || !diamond || !makingCharges) {
        throw new Error('Missing required pricing parameters');
      }

      const metalCost = this.calculateMetalCost(metal);
      const diamondCost = this.calculateDiamondCost(diamond);
      const subtotal = basePrice + metalCost + diamondCost;
      const totalMakingCharges = makingCharges;
      const totalBeforeDiscount = subtotal + totalMakingCharges;

      let discountAmount = 0;
      if (exchangeDiscount && exchangeDiscount.percentage > 0) {
        discountAmount = this.calculateDiscount(
          totalBeforeDiscount,
          totalMakingCharges,
          exchangeDiscount
        );
      }

      const totalAfterDiscount = totalBeforeDiscount - discountAmount;
      const taxAmount = (totalAfterDiscount * taxPercentage) / 100;
      const finalPrice = totalAfterDiscount + taxAmount;

      return {
        success: true,
        breakdown: {
          basePrice: this.roundPrice(basePrice),
          metalCost: this.roundPrice(metalCost),
          diamondCost: this.roundPrice(diamondCost),
          subtotal: this.roundPrice(subtotal),
          makingCharges: this.roundPrice(totalMakingCharges),
          totalBeforeDiscount: this.roundPrice(totalBeforeDiscount),
          discountAmount: this.roundPrice(discountAmount),
          totalAfterDiscount: this.roundPrice(totalAfterDiscount),
          taxPercentage,
          taxAmount: this.roundPrice(taxAmount),
          finalPrice: this.roundPrice(finalPrice),
        },
        metalDetails: {
          type: metal.displayName,
          weight: metal.weight,
          pricePerGram: metal.pricePerGram,
        },
        diamondDetails: {
          carat: diamond.carat,
          displayName: diamond.displayName,
          pricePerCarat: diamond.pricePerCarat,
        },
      };
    } catch (error) {
      return {
        success: false,
        error: error.message,
      };
    }
  }

  static calculateMetalCost(metal) {
    return metal.weight * metal.pricePerGram;
  }

  static calculateDiamondCost(diamond) {
    return diamond.carat * diamond.pricePerCarat;
  }

  static calculateDiscount(totalBeforeDiscount, makingCharges, exchangeDiscount) {
    const { percentage, applicableOn } = exchangeDiscount;

    switch (applicableOn) {
      case 'making':
        return (makingCharges * percentage) / 100;
      case 'total':
        return (totalBeforeDiscount * percentage) / 100;
      default:
        return 0;
    }
  }

  static roundPrice(price) {
    return Math.round(price * 100) / 100;
  }

  static async validateAvailability(inventory) {
    if (!inventory) {
      return {
        available: false,
        message: 'This combination is currently out of stock',
      };
    }

    const availableQuantity = inventory.quantity - inventory.reserved;

    if (availableQuantity <= 0) {
      return {
        available: false,
        message: 'This combination is currently out of stock',
      };
    }

    return {
      available: true,
      quantity: availableQuantity,
      message: 'In stock',
    };
  }
}

module.exports = PricingService;
