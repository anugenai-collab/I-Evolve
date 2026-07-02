using FluentValidation;
using LMSMaster.API.DTOs;

namespace LMSMaster.API.Validators;

public class SsoLoginRequestValidator : AbstractValidator<SsoLoginRequest>
{
    public SsoLoginRequestValidator()
    {
        RuleFor(x => x.Token)
            .NotEmpty().WithMessage("HRMS Token is required.");
    }
}
